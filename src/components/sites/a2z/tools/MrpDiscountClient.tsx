"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  Layers,
  Package,
  Percent,
  Receipt,
  RotateCcw,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { formatIndianNumber, formatINR, formatPercentage } from "@/lib/tools/discountProfitEngine";
import {
  buildMrpDiscountCopyText,
  calculateFromMrp,
  calculateFromPrices,
  calculateGstBreakdown,
  calculateMultipleDiscounts,
  MainDiscountErrors,
  MultipleDiscountErrors,
  SUPPORTED_GST_RATES,
  SupportedGstRate,
  validateGstBreakdownForm,
  validateMainDiscountForm,
  validateMultipleDiscountForm,
} from "@/lib/tools/mrpDiscountEngine";
import {
  MRP_EXAMPLE_ROWS,
  MRP_FAQS,
  MRP_QUICK_EXAMPLES,
  MRP_STEPS,
} from "./mrpDiscountContent";

const emptySubscribe = () => () => { };

function formatCalculationDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

type AdvancedPanelKey = "reverse" | "multi" | "gst-inclusive" | "gst-exclusive" | "quantity";

export function MrpDiscountClient() {
  // Primary 2-field state
  const [mrpInput, setMrpInput] = useState("");
  const [discountInput, setDiscountInput] = useState("");
  const [copied, setCopied] = useState(false);

  // Separate collapsed advanced calculators
  const [openPanels, setOpenPanels] = useState<Record<AdvancedPanelKey, boolean>>({
    reverse: false,
    multi: false,
    "gst-inclusive": false,
    "gst-exclusive": false,
    quantity: false,
  });

  // 1. Reverse Discount % state
  const [revOriginal, setRevOriginal] = useState("");
  const [revSelling, setRevSelling] = useState("");

  // 2. Multiple Successive Discounts state
  const [multiMrp, setMultiMrp] = useState("");
  const [multiD1, setMultiD1] = useState("");
  const [multiD2, setMultiD2] = useState("");
  const [multiD3, setMultiD3] = useState("");

  // 3. GST-Inclusive state
  const [gstIncPrice, setGstIncPrice] = useState("");
  const [gstIncRate, setGstIncRate] = useState<SupportedGstRate>(18);

  // 4. GST-Exclusive state
  const [gstExcPrice, setGstExcPrice] = useState("");
  const [gstExcRate, setGstExcRate] = useState<SupportedGstRate>(18);

  // 5. Quantity-based state
  const [qtyMrp, setQtyMrp] = useState("");
  const [qtyDiscount, setQtyDiscount] = useState("");
  const [qtyCount, setQtyCount] = useState("1");

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const clientDateLabel = useSyncExternalStore(
    emptySubscribe,
    () => formatCalculationDate(new Date()),
    () => ""
  );

  function togglePanel(key: AdvancedPanelKey) {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  // Live Primary Calculation (MRP + Discount %)
  const primaryLive = useMemo(() => {
    const hasBoth = mrpInput.trim() !== "" && discountInput.trim() !== "";
    const validation = validateMainDiscountForm({
      mode: "from-mrp",
      mrp: mrpInput,
      discountPercentage: discountInput,
      quantity: "1",
      sellingPrice: "",
    });

    if (!hasBoth) {
      return {
        mrpError: mrpInput.trim() !== "" ? validation.errors.mrp : undefined,
        discountError:
          discountInput.trim() !== "" ? validation.errors.discountPercentage : undefined,
        result: null,
      };
    }

    if (!validation.valid || !validation.parsed) {
      return {
        mrpError: validation.errors.mrp,
        discountError: validation.errors.discountPercentage,
        result: null,
      };
    }

    return {
      mrpError: undefined,
      discountError: undefined,
      result: calculateFromMrp(
        validation.parsed.mrp,
        validation.parsed.discountPercentage ?? 0,
        1
      ),
    };
  }, [mrpInput, discountInput]);

  // 1. Live Reverse Discount %
  const reverseLive = useMemo(() => {
    const hasBoth = revOriginal.trim() !== "" && revSelling.trim() !== "";
    const validation = validateMainDiscountForm({
      mode: "from-prices",
      mrp: revOriginal,
      sellingPrice: revSelling,
      discountPercentage: "",
      quantity: "1",
    });
    if (!hasBoth) {
      return {
        mrpError: revOriginal.trim() !== "" ? validation.errors.mrp : undefined,
        sellingError: revSelling.trim() !== "" ? validation.errors.sellingPrice : undefined,
        result: null,
      };
    }
    if (!validation.valid || !validation.parsed) {
      return {
        mrpError: validation.errors.mrp,
        sellingError: validation.errors.sellingPrice,
        result: null,
      };
    }
    return {
      mrpError: undefined,
      sellingError: undefined,
      result: calculateFromPrices(validation.parsed.mrp, validation.parsed.sellingPrice ?? 0),
    };
  }, [revOriginal, revSelling]);

  // 2. Live Multiple Successive Discounts
  const multiLive = useMemo(() => {
    const hasCore = multiMrp.trim() !== "" && multiD1.trim() !== "" && multiD2.trim() !== "";
    const validation = validateMultipleDiscountForm({
      mrp: multiMrp,
      firstDiscount: multiD1,
      secondDiscount: multiD2,
      thirdDiscount: multiD3,
    });
    if (!hasCore) {
      return {
        errors: {
          mrp: multiMrp.trim() !== "" ? validation.errors.mrp : undefined,
          firstDiscount: multiD1.trim() !== "" ? validation.errors.firstDiscount : undefined,
          secondDiscount: multiD2.trim() !== "" ? validation.errors.secondDiscount : undefined,
          thirdDiscount: multiD3.trim() !== "" ? validation.errors.thirdDiscount : undefined,
        },
        result: null,
      };
    }
    if (!validation.valid || !validation.parsed) {
      return { errors: validation.errors as MultipleDiscountErrors, result: null };
    }
    return {
      errors: {} as MultipleDiscountErrors,
      result: calculateMultipleDiscounts(
        validation.parsed.mrp,
        validation.parsed.firstDiscount,
        validation.parsed.secondDiscount,
        validation.parsed.thirdDiscount
      ),
    };
  }, [multiMrp, multiD1, multiD2, multiD3]);

  // 3. Live GST-Inclusive
  const gstIncLive = useMemo(() => {
    if (gstIncPrice.trim() === "") return { error: undefined, result: null };
    const validation = validateGstBreakdownForm({
      price: gstIncPrice,
      gstRate: gstIncRate,
      priceType: "inclusive",
    });
    if (!validation.valid || !validation.parsed) {
      return { error: validation.errors.price, result: null };
    }
    return {
      error: undefined,
      result: calculateGstBreakdown(validation.parsed.price, validation.parsed.gstRate, "inclusive"),
    };
  }, [gstIncPrice, gstIncRate]);

  // 4. Live GST-Exclusive
  const gstExcLive = useMemo(() => {
    if (gstExcPrice.trim() === "") return { error: undefined, result: null };
    const validation = validateGstBreakdownForm({
      price: gstExcPrice,
      gstRate: gstExcRate,
      priceType: "exclusive",
    });
    if (!validation.valid || !validation.parsed) {
      return { error: validation.errors.price, result: null };
    }
    return {
      error: undefined,
      result: calculateGstBreakdown(validation.parsed.price, validation.parsed.gstRate, "exclusive"),
    };
  }, [gstExcPrice, gstExcRate]);

  // 5. Live Quantity-Based Calculation
  const qtyLive = useMemo(() => {
    const hasCore = qtyMrp.trim() !== "" && qtyDiscount.trim() !== "";
    const validation = validateMainDiscountForm({
      mode: "from-mrp",
      mrp: qtyMrp,
      discountPercentage: qtyDiscount,
      quantity: qtyCount,
      sellingPrice: "",
    });
    if (!hasCore) {
      return {
        errors: {
          mrp: qtyMrp.trim() !== "" ? validation.errors.mrp : undefined,
          discountPercentage:
            qtyDiscount.trim() !== "" ? validation.errors.discountPercentage : undefined,
          quantity: qtyCount.trim() !== "" ? validation.errors.quantity : undefined,
        },
        result: null,
      };
    }
    if (!validation.valid || !validation.parsed) {
      return { errors: validation.errors as MainDiscountErrors, result: null };
    }
    return {
      errors: {} as MainDiscountErrors,
      result: calculateFromMrp(
        validation.parsed.mrp,
        validation.parsed.discountPercentage ?? 0,
        validation.parsed.quantity ?? 1
      ),
    };
  }, [qtyMrp, qtyDiscount, qtyCount]);

  function handleResetPrimary() {
    setMrpInput("");
    setDiscountInput("");
    setCopied(false);
  }

  function handleQuickExample(mrp: string, discount: string) {
    setMrpInput(mrp);
    setDiscountInput(discount);
    setCopied(false);
  }

  async function handleCopyPrimary() {
    if (!primaryLive.result) return;
    const text = buildMrpDiscountCopyText(
      primaryLive.result,
      multiLive.result,
      gstIncLive.result ?? gstExcLive.result,
      clientDateLabel || formatCalculationDate(new Date())
    );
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
          {/* Hero + Breadcrumb + Primary 2-Input Calculator */}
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
              <div className="animate-hero-up text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white/90 border border-[#E9B1C8] px-3.5 py-1 rounded-full shadow-xs">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  MRP &amp; Discount Calculator
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Enter an MRP and discount percentage to see the final selling price and savings
                  instantly.
                </p>
              </div>

              {/* Primary 2-Field Card */}
              <div className="max-w-[920px] mx-auto space-y-6">
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_-8px_rgba(55,16,36,0.1)] space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#371024]">
                        Quick Discount Check
                      </h2>
                      <p className="text-[13px] text-[#723351]">
                        Results update automatically as you type.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      {primaryLive.result && (
                        <button
                          type="button"
                          onClick={() =>
                            document
                              .querySelector("[data-tool-results]")
                              ?.scrollIntoView({ behavior: "smooth", block: "start" })
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                        >
                          <span>View Result &darr;</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleResetPrimary}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[13px] font-semibold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Examples */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] mr-1">
                      Examples:
                    </span>
                    {MRP_QUICK_EXAMPLES.map((ex) => {
                      const active = mrpInput === ex.mrp && discountInput === ex.discount;
                      return (
                        <button
                          key={ex.label}
                          type="button"
                          onClick={() => handleQuickExample(ex.mrp, ex.discount)}
                          className={`px-3 py-1 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${active
                            ? "bg-[#904C6B] border-[#904C6B] text-white"
                            : "bg-[#FDF8FA] border-[#E9B1C8] text-[#551F3A] hover:border-[#904C6B]"
                            }`}
                        >
                          {ex.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* 2 Essential Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="main-mrp" className="block text-[15px] font-semibold text-[#371024]">
                        MRP (₹) <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${primaryLive.mrpError
                          ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                          : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                          }`}
                      >
                        <span className="px-4 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[16px] font-semibold border-r border-[#E9B1C8]">
                          ₹
                        </span>
                        <input
                          id="main-mrp"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="any"
                          value={mrpInput}
                          onChange={(e) => setMrpInput(e.target.value)}
                          placeholder="e.g., 1000"
                          aria-invalid={Boolean(primaryLive.mrpError)}
                          className="w-full px-4 py-3 text-[16px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                      </div>
                      {primaryLive.mrpError ? (
                        <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                          {primaryLive.mrpError}
                        </p>
                      ) : (
                        <p className="text-[12px] text-[#723351]/90">Original tag price per unit.</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="main-discount" className="block text-[15px] font-semibold text-[#371024]">
                        Discount (%) <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${primaryLive.discountError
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
                          value={discountInput}
                          onChange={(e) => setDiscountInput(e.target.value)}
                          placeholder="e.g., 20"
                          aria-invalid={Boolean(primaryLive.discountError)}
                          className="w-full px-4 py-3 text-[16px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                        <span className="px-4 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[16px] font-semibold border-l border-[#E9B1C8]">
                          %
                        </span>
                      </div>
                      {primaryLive.discountError ? (
                        <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                          {primaryLive.discountError}
                        </p>
                      ) : (
                        <p className="text-[12px] text-[#723351]/90">Discount offered (0% to 100%).</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Live Instant Result Card */}
                {primaryLive.result && (
                  <div
                    data-tool-results
                    className="scroll-mt-24 bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5"
                    aria-live="polite"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                      <h2 className="text-[20px] font-extrabold text-[#371024]">
                        Price &amp; Savings Summary
                      </h2>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyPrimary}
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
                              <span>Copy Result</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleResetPrimary}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[13px] font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Highlighted Final Price */}
                      <div className="rounded-2xl border border-[#904C6B] bg-[#371024] text-white p-4">
                        <div className="text-[12.5px] font-semibold text-[#E9B1C8]">Final Price</div>
                        <div className="text-[28px] font-extrabold tabular-nums mt-0.5">
                          {formatINR(primaryLive.result.finalPricePerUnit)}
                        </div>
                        <div className="text-[12px] text-[#E9B1C8]/90 mt-0.5">
                          Final selling price
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                        <div className="text-[12.5px] font-semibold text-[#723351]">Original Price</div>
                        <div className="text-[22px] font-extrabold text-[#371024] tabular-nums mt-0.5">
                          {formatINR(primaryLive.result.mrp)}
                        </div>
                        <div className="text-[12px] text-[#723351]/85">MRP before discount</div>
                      </div>

                      <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                        <div className="text-[12.5px] font-semibold text-[#723351]">Discount Amount</div>
                        <div className="text-[22px] font-extrabold text-[#904C6B] tabular-nums mt-0.5">
                          {formatINR(primaryLive.result.discountPerUnit)}
                        </div>
                        <div className="text-[12px] text-[#723351]/85">
                          {formatPercentage(primaryLive.result.discountPercentage)} off
                        </div>
                      </div>

                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <div className="text-[12.5px] font-semibold text-emerald-800">
                          Customer Savings
                        </div>
                        <div className="text-[22px] font-extrabold text-emerald-800 tabular-nums mt-0.5">
                          {formatINR(primaryLive.result.discountPerUnit)}
                        </div>
                        <div className="text-[12px] text-emerald-700">Saved on this item</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5 Separate Collapsible Advanced Calculators */}
                <div className="space-y-3 pt-2">
                  <div className="text-[13px] font-bold uppercase tracking-wider text-[#723351] px-1">
                    More Discount &amp; GST Calculators (Optional)
                  </div>

                  {/* 1. Reverse Discount % */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePanel("reverse")}
                      aria-expanded={openPanels.reverse}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-[15.5px] text-[#371024]">
                        <Percent className="w-4.5 h-4.5 text-[#904C6B]" aria-hidden="true" />
                        <span>Calculate Discount % from Original &amp; Selling Prices</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#904C6B] transition-transform ${openPanels.reverse ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openPanels.reverse && (
                      <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/60 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label htmlFor="rev-orig" className="block text-[13.5px] font-semibold text-[#371024]">
                              Original Price (₹)
                            </label>
                            <input
                              id="rev-orig"
                              type="number"
                              min="0"
                              step="any"
                              value={revOriginal}
                              onChange={(e) => setRevOriginal(e.target.value)}
                              placeholder="e.g., 1000"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] outline-none focus:border-[#904C6B]"
                            />
                            {reverseLive.mrpError && (
                              <p role="alert" className="text-[12px] text-red-700">{reverseLive.mrpError}</p>
                            )}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="rev-sell" className="block text-[13.5px] font-semibold text-[#371024]">
                              Selling Price (₹)
                            </label>
                            <input
                              id="rev-sell"
                              type="number"
                              min="0"
                              step="any"
                              value={revSelling}
                              onChange={(e) => setRevSelling(e.target.value)}
                              placeholder="e.g., 800"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] outline-none focus:border-[#904C6B]"
                            />
                            {reverseLive.sellingError && (
                              <p role="alert" className="text-[12px] text-red-700">{reverseLive.sellingError}</p>
                            )}
                          </div>
                        </div>
                        {reverseLive.result && (
                          <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 flex flex-wrap items-center justify-between gap-4">
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Discount Percentage</div>
                              <div className="text-[22px] font-extrabold text-[#904C6B]">
                                {formatPercentage(reverseLive.result.discountPercentage)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Customer Savings</div>
                              <div className="text-[20px] font-bold text-[#371024]">
                                {formatINR(reverseLive.result.discountPerUnit)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 2. Multiple Successive Discounts */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePanel("multi")}
                      aria-expanded={openPanels.multi}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-[15.5px] text-[#371024]">
                        <Layers className="w-4.5 h-4.5 text-[#904C6B]" aria-hidden="true" />
                        <span>Multiple Successive Discounts (e.g., 20% + 10% off)</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#904C6B] transition-transform ${openPanels.multi ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openPanels.multi && (
                      <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/60 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          <div className="space-y-1">
                            <label htmlFor="m-mrp" className="block text-[13px] font-semibold text-[#371024]">
                              MRP (₹)
                            </label>
                            <input
                              id="m-mrp"
                              type="number"
                              min="0"
                              step="any"
                              value={multiMrp}
                              onChange={(e) => setMultiMrp(e.target.value)}
                              placeholder="1000"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {multiLive.errors.mrp && <p className="text-[11.5px] text-red-700">{multiLive.errors.mrp}</p>}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="m-d1" className="block text-[13px] font-semibold text-[#371024]">
                              1st Discount (%)
                            </label>
                            <input
                              id="m-d1"
                              type="number"
                              min="0"
                              max="100"
                              step="any"
                              value={multiD1}
                              onChange={(e) => setMultiD1(e.target.value)}
                              placeholder="20"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {multiLive.errors.firstDiscount && <p className="text-[11.5px] text-red-700">{multiLive.errors.firstDiscount}</p>}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="m-d2" className="block text-[13px] font-semibold text-[#371024]">
                              2nd Discount (%)
                            </label>
                            <input
                              id="m-d2"
                              type="number"
                              min="0"
                              max="100"
                              step="any"
                              value={multiD2}
                              onChange={(e) => setMultiD2(e.target.value)}
                              placeholder="10"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {multiLive.errors.secondDiscount && <p className="text-[11.5px] text-red-700">{multiLive.errors.secondDiscount}</p>}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="m-d3" className="block text-[13px] font-semibold text-[#371024]">
                              3rd Discount (%) <span className="font-normal text-[#723351]">(Opt.)</span>
                            </label>
                            <input
                              id="m-d3"
                              type="number"
                              min="0"
                              max="100"
                              step="any"
                              value={multiD3}
                              onChange={(e) => setMultiD3(e.target.value)}
                              placeholder="0"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {multiLive.errors.thirdDiscount && <p className="text-[11.5px] text-red-700">{multiLive.errors.thirdDiscount}</p>}
                          </div>
                        </div>
                        {multiLive.result && (
                          <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Final Price</div>
                              <div className="text-[20px] font-extrabold text-[#371024]">
                                {formatINR(multiLive.result.priceAfterThird)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Effective Discount</div>
                              <div className="text-[20px] font-bold text-[#904C6B]">
                                {formatPercentage(multiLive.result.effectiveDiscountPercentage)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Total Savings</div>
                              <div className="text-[20px] font-bold text-emerald-700">
                                {formatINR(multiLive.result.totalSavings)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 3. GST-Inclusive Calculation */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePanel("gst-inclusive")}
                      aria-expanded={openPanels["gst-inclusive"]}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-[15.5px] text-[#371024]">
                        <Receipt className="w-4.5 h-4.5 text-[#904C6B]" aria-hidden="true" />
                        <span>GST-Inclusive Calculation (Extract GST from Price)</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#904C6B] transition-transform ${openPanels["gst-inclusive"] ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openPanels["gst-inclusive"] && (
                      <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/60 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                          <div className="space-y-1">
                            <label htmlFor="gst-inc-price" className="block text-[13.5px] font-semibold text-[#371024]">
                              GST-Inclusive Price (₹)
                            </label>
                            <input
                              id="gst-inc-price"
                              type="number"
                              min="0"
                              step="any"
                              value={gstIncPrice}
                              onChange={(e) => setGstIncPrice(e.target.value)}
                              placeholder="e.g., 1180"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] outline-none focus:border-[#904C6B]"
                            />
                            {gstIncLive.error && <p className="text-[12px] text-red-700">{gstIncLive.error}</p>}
                          </div>
                          <div className="space-y-1">
                            <span className="block text-[13.5px] font-semibold text-[#371024]">GST Rate</span>
                            <div className="flex flex-wrap gap-1.5">
                              {SUPPORTED_GST_RATES.map((rate) => (
                                <button
                                  key={rate}
                                  type="button"
                                  onClick={() => setGstIncRate(rate)}
                                  className={`px-3 py-2 rounded-xl text-[13px] font-semibold border cursor-pointer ${gstIncRate === rate
                                    ? "bg-[#904C6B] border-[#904C6B] text-white"
                                    : "bg-white border-[#CC8BA6] text-[#551F3A]"
                                    }`}
                                >
                                  {rate}%
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        {gstIncLive.result && (
                          <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Base Price (Excl. GST)</div>
                              <div className="text-[20px] font-extrabold text-[#371024]">
                                {formatINR(gstIncLive.result.basePrice)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">GST Amount ({gstIncLive.result.gstRate}%)</div>
                              <div className="text-[20px] font-bold text-[#904C6B]">
                                {formatINR(gstIncLive.result.gstAmount)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Inclusive Total</div>
                              <div className="text-[20px] font-bold text-[#371024]">
                                {formatINR(gstIncLive.result.finalPrice)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 4. GST-Exclusive Calculation */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePanel("gst-exclusive")}
                      aria-expanded={openPanels["gst-exclusive"]}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-[15.5px] text-[#371024]">
                        <Receipt className="w-4.5 h-4.5 text-[#904C6B]" aria-hidden="true" />
                        <span>GST-Exclusive Calculation (Add GST to Base Price)</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#904C6B] transition-transform ${openPanels["gst-exclusive"] ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openPanels["gst-exclusive"] && (
                      <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/60 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                          <div className="space-y-1">
                            <label htmlFor="gst-exc-price" className="block text-[13.5px] font-semibold text-[#371024]">
                              Base Price (Excl. GST) (₹)
                            </label>
                            <input
                              id="gst-exc-price"
                              type="number"
                              min="0"
                              step="any"
                              value={gstExcPrice}
                              onChange={(e) => setGstExcPrice(e.target.value)}
                              placeholder="e.g., 1000"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] outline-none focus:border-[#904C6B]"
                            />
                            {gstExcLive.error && <p className="text-[12px] text-red-700">{gstExcLive.error}</p>}
                          </div>
                          <div className="space-y-1">
                            <span className="block text-[13.5px] font-semibold text-[#371024]">GST Rate</span>
                            <div className="flex flex-wrap gap-1.5">
                              {SUPPORTED_GST_RATES.map((rate) => (
                                <button
                                  key={rate}
                                  type="button"
                                  onClick={() => setGstExcRate(rate)}
                                  className={`px-3 py-2 rounded-xl text-[13px] font-semibold border cursor-pointer ${gstExcRate === rate
                                    ? "bg-[#904C6B] border-[#904C6B] text-white"
                                    : "bg-white border-[#CC8BA6] text-[#551F3A]"
                                    }`}
                                >
                                  {rate}%
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        {gstExcLive.result && (
                          <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Base Price</div>
                              <div className="text-[20px] font-bold text-[#371024]">
                                {formatINR(gstExcLive.result.basePrice)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">GST Amount ({gstExcLive.result.gstRate}%)</div>
                              <div className="text-[20px] font-bold text-[#904C6B]">
                                {formatINR(gstExcLive.result.gstAmount)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Final Price (Incl. GST)</div>
                              <div className="text-[20px] font-extrabold text-[#371024]">
                                {formatINR(gstExcLive.result.finalPrice)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 5. Quantity-Based Price Calculation */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePanel("quantity")}
                      aria-expanded={openPanels.quantity}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-[15.5px] text-[#371024]">
                        <Package className="w-4.5 h-4.5 text-[#904C6B]" aria-hidden="true" />
                        <span>Quantity-Based Price Calculation</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#904C6B] transition-transform ${openPanels.quantity ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openPanels.quantity && (
                      <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/60 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label htmlFor="q-mrp" className="block text-[13px] font-semibold text-[#371024]">
                              MRP per Unit (₹)
                            </label>
                            <input
                              id="q-mrp"
                              type="number"
                              min="0"
                              step="any"
                              value={qtyMrp}
                              onChange={(e) => setQtyMrp(e.target.value)}
                              placeholder="500"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {qtyLive.errors.mrp && <p className="text-[11.5px] text-red-700">{qtyLive.errors.mrp}</p>}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="q-disc" className="block text-[13px] font-semibold text-[#371024]">
                              Discount (%)
                            </label>
                            <input
                              id="q-disc"
                              type="number"
                              min="0"
                              max="100"
                              step="any"
                              value={qtyDiscount}
                              onChange={(e) => setQtyDiscount(e.target.value)}
                              placeholder="15"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {qtyLive.errors.discountPercentage && <p className="text-[11.5px] text-red-700">{qtyLive.errors.discountPercentage}</p>}
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="q-count" className="block text-[13px] font-semibold text-[#371024]">
                              Quantity (units)
                            </label>
                            <input
                              id="q-count"
                              type="number"
                              min="1"
                              step="1"
                              value={qtyCount}
                              onChange={(e) => setQtyCount(e.target.value)}
                              placeholder="3"
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[14px] outline-none focus:border-[#904C6B]"
                            />
                            {qtyLive.errors.quantity && <p className="text-[11.5px] text-red-700">{qtyLive.errors.quantity}</p>}
                          </div>
                        </div>
                        {qtyLive.result && (
                          <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">
                                Total Final Price ({formatIndianNumber(qtyLive.result.quantity)} units)
                              </div>
                              <div className="text-[20px] font-extrabold text-[#371024]">
                                {formatINR(qtyLive.result.totalFinalPrice)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Total Original MRP</div>
                              <div className="text-[20px] font-bold text-[#551F3A]">
                                {formatINR(qtyLive.result.totalOriginalPrice)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[12px] text-[#723351] font-semibold">Total Savings</div>
                              <div className="text-[20px] font-bold text-emerald-700">
                                {formatINR(qtyLive.result.totalDiscount)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MRP_EXAMPLE_ROWS.map((sc) => (
                  <div
                    key={sc.scenario}
                    className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-xs space-y-3"
                  >
                    <h3 className="text-[16.5px] font-bold text-[#371024]">{sc.scenario}</h3>
                    <div className="text-[13.5px] text-[#551F3A] space-y-1">
                      <p>{sc.inputs}</p>
                      <p className="font-bold text-[#904C6B]">{sc.result}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How to Use */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
                  Simple 4-Step Guide
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  How to Use the MRP &amp; Discount Calculator
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {MRP_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_12px_rgba(55,16,36,0.04)]"
                  >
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
                ))}
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Common Questions
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3.5">
                {MRP_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <div
                      key={faq.q}
                      className={`bg-white border rounded-2xl overflow-hidden transition-colors ${isOpen ? "border-[#904C6B]" : "border-[#E9B1C8] hover:border-[#904C6B]"
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FDF8FA]"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`text-[12px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${isOpen
                              ? "bg-[#904C6B] text-white"
                              : "bg-[#E9B1C8]/35 text-[#723351]"
                              }`}
                          >
                            {num}
                          </span>
                          <h3 className="text-[15.5px] font-semibold text-[#371024]">{faq.q}</h3>
                        </div>
                        <ChevronDown
                          className={`w-4.5 h-4.5 text-[#904C6B] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                          aria-hidden="true"
                        />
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

          {/* CTA */}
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
                    Handle MRP billing, counter discounts, GST taxes, barcode scanning, and thermal
                    receipts effortlessly with Atriowings Billing Software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link
                      href="/tools/discount-profit-impact-analyzer"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Discount &amp; Profit Analyzer
                    </Link>
                    <Link
                      href="/tools/free-invoice-generator"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Free Invoice Generator
                    </Link>
                    <Link
                      href="/solutions/pos"
                      className="hover:text-white underline underline-offset-4"
                    >
                      POS &amp; Barcode Billing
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
