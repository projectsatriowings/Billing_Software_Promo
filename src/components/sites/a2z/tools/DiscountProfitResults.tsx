"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  MinusCircle,
  Printer,
  TrendingDown,
  XCircle,
} from "lucide-react";
import {
  buildSummaryCopyText,
  DiscountProfitResult,
  formatIndianNumber,
  formatINR,
  formatPercentage,
  getStatusDetails,
} from "@/lib/tools/discountProfitEngine";
import { downloadDiscountProfitPdf } from "@/lib/tools/discountProfitPdf";

interface DiscountProfitResultsProps {
  result: DiscountProfitResult;
  calculationDate: string;
}

const STATUS_STYLES = {
  profitable: {
    container: "bg-emerald-50 border-emerald-200 text-emerald-950",
    badge: "bg-emerald-600 text-white",
    iconColor: "text-emerald-700",
    textAccent: "text-emerald-700",
  },
  "break-even": {
    container: "bg-amber-50 border-amber-200 text-amber-950",
    badge: "bg-amber-600 text-white",
    iconColor: "text-amber-700",
    textAccent: "text-amber-800",
  },
  loss: {
    container: "bg-red-50 border-red-200 text-red-950",
    badge: "bg-red-600 text-white",
    iconColor: "text-red-700",
    textAccent: "text-red-700",
  },
} as const;

export function DiscountProfitResults({ result, calculationDate }: DiscountProfitResultsProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const statusDetails = getStatusDetails(result);
  const statusStyle = STATUS_STYLES[result.status];

  const maxAbsComparisonProfit = Math.max(
    1,
    ...result.comparisonRows.map((row) => Math.abs(row.profitPerUnit))
  );
  const anyComparisonExceedsMax = result.comparisonRows.some((row) => row.exceedsMaxDiscount);

  const maxDiscountDisplay =
    result.maxDiscountWithoutLoss === null
      ? "Not Applicable (Selling price is ₹0)"
      : result.isAlreadyAtLossBeforeDiscount
      ? "0% (Already at a loss)"
      : formatPercentage(result.maxDiscountWithoutLoss);

  async function handleCopy() {
    const text = buildSummaryCopyText(result, calculationDate);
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

  function handleDownloadPdf() {
    downloadDiscountProfitPdf(result, calculationDate);
  }

  function handlePrint() {
    window.print();
  }

  const primaryCards = [
    {
      label: "Original Selling Price",
      value: formatINR(result.originalSellingPrice),
      sub: "Per unit before discount",
      tone: "text-[#371024]",
    },
    {
      label: "Discount Amount",
      value: formatINR(result.discountAmount),
      sub: `${formatPercentage(result.discountPercentage)} off per unit`,
      tone: "text-[#723351]",
    },
    {
      label: "Final Selling Price",
      value: formatINR(result.discountedSellingPrice),
      sub: "Customer pays per unit",
      tone: "text-[#371024]",
    },
    {
      label: "Profit Per Unit After Discount",
      value: formatINR(result.profitAfterDiscount),
      sub:
        result.status === "loss"
          ? "Net loss per unit"
          : result.status === "break-even"
          ? "Break-even (₹0 profit)"
          : "Net profit per unit",
      tone: statusStyle.textAccent,
    },
    {
      label: "Profit Margin After Discount",
      value: formatPercentage(result.newProfitMargin),
      sub:
        result.newProfitMargin === null
          ? "Final selling price is ₹0"
          : `Original margin was ${formatPercentage(result.originalProfitMargin)}`,
      tone: result.status === "loss" ? "text-red-700" : "text-[#371024]",
    },
    {
      label: "Total Profit Based on Quantity",
      value: formatINR(result.totalProfitAfterDiscount),
      sub: `Across ${formatIndianNumber(result.quantity)} unit${result.quantity > 1 ? "s" : ""}`,
      tone: statusStyle.textAccent,
    },
  ];

  const comparisonTableRows = [
    {
      label: "Selling Price",
      before: formatINR(result.originalSellingPrice),
      after: formatINR(result.discountedSellingPrice),
    },
    {
      label: "Purchase Cost",
      before: formatINR(result.purchaseCost),
      after: formatINR(result.purchaseCost),
    },
    {
      label: "Profit Per Unit",
      before: formatINR(result.originalProfitPerUnit),
      after: formatINR(result.profitAfterDiscount),
      highlightAfterTone: statusStyle.textAccent,
    },
    {
      label: "Profit Margin",
      before: formatPercentage(result.originalProfitMargin),
      after: formatPercentage(result.newProfitMargin),
    },
    {
      label: "Markup",
      before: formatPercentage(result.originalMarkup),
      after: formatPercentage(result.newMarkup),
    },
  ];

  return (
    <div id="profit-analysis-results" className="space-y-8" aria-live="polite">
      {/* Results Header & Export Actions */}
      <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E9B1C8]/70">
          <div>
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full mb-2">
              Profit Analysis Results
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] leading-snug">
              {result.productName}
            </h2>
            <p className="text-[13px] text-[#723351] mt-0.5">
              Calculated on {calculationDate} &middot; Quantity:{" "}
              <strong className="text-[#371024]">
                {formatIndianNumber(result.quantity)} unit{result.quantity > 1 ? "s" : ""}
              </strong>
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
              onClick={handleCopy}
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
            Clipboard access was blocked by your browser. Please use Download PDF or Print Results.
          </p>
        )}

        {/* Profit Status Indicator */}
        <div
          role="status"
          className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3.5 ${statusStyle.container}`}
        >
          <div className="shrink-0">
            {result.status === "profitable" && (
              <CheckCircle2 className={`w-7 h-7 ${statusStyle.iconColor}`} aria-hidden="true" />
            )}
            {result.status === "break-even" && (
              <MinusCircle className={`w-7 h-7 ${statusStyle.iconColor}`} aria-hidden="true" />
            )}
            {result.status === "loss" && (
              <XCircle className={`w-7 h-7 ${statusStyle.iconColor}`} aria-hidden="true" />
            )}
          </div>
          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${statusStyle.badge}`}
              >
                {statusDetails.label}
              </span>
              <span className="text-[15.5px] font-bold">{statusDetails.headline}</span>
            </div>
            <p className="text-[13.5px] opacity-90 leading-relaxed">{statusDetails.explanation}</p>
          </div>
        </div>

        {/* Already at loss / Exceeds max discount alerts */}
        {result.isAlreadyAtLossBeforeDiscount && (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 flex items-start gap-3 text-red-900 text-[13.5px]">
            <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Product Already Sold at a Loss:</strong> Your purchase cost (
              {formatINR(result.purchaseCost)}) is higher than your original selling price (
              {formatINR(result.originalSellingPrice)}). Even with a 0% discount, every unit loses{" "}
              {formatINR(Math.abs(result.originalProfitPerUnit))}.
            </div>
          </div>
        )}

        {!result.isAlreadyAtLossBeforeDiscount && result.exceedsMaxDiscount && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-amber-950 text-[13.5px]">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Discount Exceeds Break-Even Limit:</strong> Your{" "}
              {formatPercentage(result.discountPercentage)} discount is higher than the maximum safe
              discount of <strong>{maxDiscountDisplay}</strong> without making a loss.
            </div>
          </div>
        )}

        {/* Primary Result Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {primaryCards.map((card) => (
            <div
              key={card.label}
              className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1.5"
            >
              <div className="text-[12.5px] font-semibold text-[#723351]">{card.label}</div>
              <div className={`text-[24px] sm:text-[26px] font-extrabold leading-tight ${card.tone}`}>
                {card.value}
              </div>
              <div className="text-[12.5px] text-[#551F3A]/80">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Profit Comparison Table + Profit Impact Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Before vs After Table */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-[18px] font-bold text-[#371024]">
              Before vs. After Discount Comparison
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#E9B1C8]/30 text-[#371024] text-[13.5px] font-bold">
                    <th className="p-3.5">Particulars</th>
                    <th className="p-3.5 text-right">Before Discount</th>
                    <th className="p-3.5 text-right bg-[#551F3A] text-white">After Discount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9B1C8]/60 text-[14px]">
                  {comparisonTableRows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F9EEF3]/60 transition-colors">
                      <td className="p-3.5 font-semibold text-[#371024]">{row.label}</td>
                      <td className="p-3.5 text-right font-medium text-[#551F3A]">{row.before}</td>
                      <td
                        className={`p-3.5 text-right font-bold bg-[#F9EEF3]/45 ${
                          row.highlightAfterTone ?? "text-[#371024]"
                        }`}
                      >
                        {row.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Profit Impact Summary */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-[18px] font-bold text-[#371024]">Profit Impact Summary</h3>
            <div className="bg-[#F9EEF3]/55 border border-[#E9B1C8] rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E9B1C8]/70">
                <span className="text-[13.5px] font-medium text-[#551F3A]">
                  Profit Lost Per Unit
                </span>
                <span className="text-[16px] font-extrabold text-[#371024]">
                  {formatINR(result.profitLostPerUnit)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E9B1C8]/70">
                <span className="text-[13.5px] font-medium text-[#551F3A]">
                  Total Profit Lost ({formatIndianNumber(result.quantity)} unit
                  {result.quantity > 1 ? "s" : ""})
                </span>
                <span className="text-[16px] font-extrabold text-[#371024]">
                  {formatINR(result.totalProfitLost)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E9B1C8]/70">
                <span className="text-[13.5px] font-medium text-[#551F3A]">
                  Percentage Reduction in Profit
                </span>
                <span className="inline-flex items-center gap-1 text-[16px] font-extrabold text-[#723351]">
                  {result.profitReductionPercentage !== null && result.profitReductionPercentage > 0 && (
                    <TrendingDown className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {result.profitReductionPercentage === null
                      ? "Not Applicable"
                      : formatPercentage(result.profitReductionPercentage)}
                  </span>
                </span>
              </div>

              <div className="rounded-xl bg-white border border-[#CC8BA6] p-3.5 space-y-1">
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#904C6B]">
                  Maximum Discount Without Loss
                </div>
                <div className="text-[20px] font-extrabold text-[#371024]">
                  {maxDiscountDisplay}
                </div>
                <p className="text-[12px] text-[#551F3A]/80 leading-snug">
                  {result.isAlreadyAtLossBeforeDiscount
                    ? "Increase your selling price above purchase cost before offering any discount."
                    : result.maxDiscountWithoutLoss === null
                    ? "Enter a positive original selling price to calculate your break-even ceiling."
                    : `Offering more than ${formatPercentage(result.maxDiscountWithoutLoss)} will result in a loss per unit.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Discount Comparison Analyzer (5% - 25%) */}
      <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full mb-2">
              Scenario Comparison
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024]">
              Discount Comparison Analyzer (5% to 25%)
            </h2>
            <p className="text-[14px] text-[#551F3A]/85 mt-1">
              See how different discount tiers affect your selling price, per-unit profit, and profit
              margin for {result.productName}.
            </p>
          </div>
          {result.maxDiscountWithoutLoss !== null && !result.isAlreadyAtLossBeforeDiscount && (
            <div className="text-[13px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-3.5 py-2 rounded-xl shrink-0">
              Break-even limit: <strong className="text-[#371024]">{maxDiscountDisplay}</strong>
            </div>
          )}
        </div>

        {(anyComparisonExceedsMax || result.isAlreadyAtLossBeforeDiscount) && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-amber-950 text-[13.5px]">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              {result.isAlreadyAtLossBeforeDiscount ? (
                <span>
                  <strong>All discount tiers produce a loss</strong> because your purchase cost (
                  {formatINR(result.purchaseCost)}) exceeds your original selling price (
                  {formatINR(result.originalSellingPrice)}).
                </span>
              ) : (
                <span>
                  <strong>Loss Threshold Warning:</strong> Discounts above{" "}
                  <strong>{maxDiscountDisplay}</strong> push your selling price below your{" "}
                  {formatINR(result.purchaseCost)} purchase cost. Highlighted warning rows show a
                  loss.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#371024] text-white text-[13.5px] font-bold">
                <th className="p-3.5">Discount</th>
                <th className="p-3.5 text-right">Final Selling Price</th>
                <th className="p-3.5 text-right">Profit Per Unit</th>
                <th className="p-3.5 text-right">Profit Margin</th>
                <th className="p-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9B1C8]/60 text-[14px]">
              {result.comparisonRows.map((row) => {
                const rowStatusBadge =
                  row.status === "profitable"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : row.status === "break-even"
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : "bg-red-50 text-red-800 border-red-200";

                const rowStatusLabel =
                  row.status === "profitable"
                    ? "Profitable"
                    : row.status === "break-even"
                    ? "Break-even"
                    : "Loss";

                return (
                  <tr
                    key={row.discountPercentage}
                    className={
                      row.isCurrentDiscount
                        ? "bg-[#F9EEF3] ring-1 ring-inset ring-[#904C6B]"
                        : "hover:bg-[#FDF8FA] transition-colors"
                    }
                  >
                    <td className="p-3.5 font-bold text-[#371024]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{row.discountPercentage}%</span>
                        {row.isCurrentDiscount && (
                          <span className="text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#904C6B] text-white">
                            Your Input
                          </span>
                        )}
                        {row.exceedsMaxDiscount && (
                          <span className="text-[11px] font-semibold text-red-700">
                            Exceeds max safe discount
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5 text-right font-medium text-[#371024]">
                      {formatINR(row.finalSellingPrice)}
                    </td>
                    <td
                      className={`p-3.5 text-right font-bold ${
                        row.status === "loss"
                          ? "text-red-700"
                          : row.status === "break-even"
                          ? "text-amber-800"
                          : "text-emerald-700"
                      }`}
                    >
                      {formatINR(row.profitPerUnit)}
                    </td>
                    <td className="p-3.5 text-right font-semibold text-[#551F3A]">
                      {formatPercentage(row.profitMargin)}
                    </td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`inline-block text-[11.5px] font-bold px-2.5 py-0.5 rounded-full border ${rowStatusBadge}`}
                      >
                        {rowStatusLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Visual Profit Comparison Bars */}
        <div className="bg-[#FDF8FA] border border-[#E9B1C8]/80 rounded-2xl p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[15.5px] font-bold text-[#371024]">
              Visual Profit Impact Across Discount Levels
            </h3>
            <span className="text-[12px] text-[#723351] font-medium">
              Bar length represents per-unit profit magnitude
            </span>
          </div>
          <div className="space-y-3">
            {result.comparisonRows.map((row) => {
              const widthPct =
                row.profitPerUnit === 0
                  ? 0
                  : Math.max(4, Math.round((Math.abs(row.profitPerUnit) / maxAbsComparisonProfit) * 100));
              const barClass =
                row.status === "loss"
                  ? "bg-red-500"
                  : row.status === "break-even"
                  ? "bg-amber-500"
                  : row.isCurrentDiscount
                  ? "bg-[#904C6B]"
                  : "bg-[#CC8BA6]";

              return (
                <div key={row.discountPercentage} className="space-y-1">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-[#371024]">
                      {row.discountPercentage}% Discount{" "}
                      {row.isCurrentDiscount && (
                        <span className="text-[#904C6B] font-bold">(Selected)</span>
                      )}
                    </span>
                    <span
                      className={`font-bold ${
                        row.status === "loss"
                          ? "text-red-700"
                          : row.status === "break-even"
                          ? "text-amber-800"
                          : "text-[#371024]"
                      }`}
                    >
                      {formatINR(row.profitPerUnit)} / unit ({formatPercentage(row.profitMargin, "N/A")})
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white border border-[#E9B1C8]/70 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barClass}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
