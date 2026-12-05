"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  HelpCircle,
  Info,
  Package,
  Printer,
  XCircle,
} from "lucide-react";
import { formatIndianNumber, formatINR } from "@/lib/tools/discountProfitEngine";
import {
  buildSmartReorderCopyText,
  formatDays,
  formatUnits,
  getStockStatusMeta,
  SmartReorderResult,
} from "@/lib/tools/smartReorderEngine";
import { downloadSmartReorderPdf } from "@/lib/tools/smartReorderPdf";

interface SmartReorderResultsProps {
  result: SmartReorderResult;
  calculationDate: string;
}

const STATUS_THEMES = {
  "reorder-now": {
    container: "bg-red-50 border-red-200 text-red-950",
    badge: "bg-red-600 text-white",
    iconColor: "text-red-700",
    textAccent: "text-red-700",
  },
  "reorder-soon": {
    container: "bg-amber-50 border-amber-200 text-amber-950",
    badge: "bg-amber-600 text-white",
    iconColor: "text-amber-700",
    textAccent: "text-amber-800",
  },
  "stock-healthy": {
    container: "bg-emerald-50 border-emerald-200 text-emerald-950",
    badge: "bg-emerald-600 text-white",
    iconColor: "text-emerald-700",
    textAccent: "text-emerald-700",
  },
  "no-sales-data": {
    container: "bg-[#F9EEF3] border-[#CC8BA6] text-[#371024]",
    badge: "bg-[#904C6B] text-white",
    iconColor: "text-[#723351]",
    textAccent: "text-[#723351]",
  },
} as const;

export function SmartReorderResults({ result, calculationDate }: SmartReorderResultsProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const statusMeta = getStockStatusMeta(result.status);
  const theme = STATUS_THEMES[result.status];

  async function handleCopy() {
    const text = buildSmartReorderCopyText(result, calculationDate);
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
    downloadSmartReorderPdf(result, calculationDate);
  }

  function handlePrint() {
    window.print();
  }

  const primaryCards = [
    {
      label: "Stock in Shop Now",
      value: `${formatUnits(result.currentStock)} units`,
      sub:
        result.minimumStockLevel !== null
          ? `Reference min level: ${formatUnits(result.minimumStockLevel)} units`
          : "Available to sell",
      tone: "text-[#371024]",
    },
    {
      label: "Order When Stock Reaches",
      value: `${formatUnits(result.reorderPoint)} units`,
      sub: `Delivery wait (${formatUnits(result.leadTimeDemand)}) + Backup (${formatUnits(result.safetyStock)})`,
      tone: "text-[#723351]",
    },
    {
      label: "Stock Will Last",
      value: formatDays(result.daysOfStockRemaining),
      sub:
        result.daysOfStockRemaining === null
          ? "Cannot estimate without sales"
          : `At ${formatUnits(result.averageDailySales)} units/day`,
      tone: result.status === "reorder-now" ? "text-red-700" : "text-[#371024]",
    },
    {
      label: "How Much to Order",
      value:
        result.status === "no-sales-data"
          ? "Not Recommended"
          : `${formatUnits(result.finalRecommendedQuantity)} units`,
      sub:
        result.status === "no-sales-data"
          ? "No automatic order without sales"
          : result.finalRecommendedQuantity === 0
          ? "No order needed right now"
          : result.moqApplied || result.packRoundingApplied
          ? `Base ${formatUnits(result.baseRecommendedQuantity)} adjusted for supplier rules`
          : `Covers ${formatIndianNumber(result.desiredCoverageDays)} days + backup`,
      tone:
        result.status === "reorder-now" || result.status === "reorder-soon"
          ? "text-[#904C6B]"
          : "text-[#371024]",
    },
    {
      label: "Estimated Order Bill",
      value:
        result.estimatedPurchaseCost !== null
          ? formatINR(result.estimatedPurchaseCost)
          : "Not provided",
      sub:
        result.purchasePrice !== null
          ? `At ${formatINR(result.purchasePrice)} per piece`
          : "Enter buying price above to see total bill",
      tone: "text-[#371024]",
    },
    {
      label: "Stock Status",
      value: statusMeta.label,
      sub:
        result.daysUntilReorderPoint !== null && result.daysUntilReorderPoint > 0
          ? `${formatDays(result.daysUntilReorderPoint)} until you need to order`
          : result.status === "reorder-now"
          ? "Time to place a new order"
          : "Review sales activity",
      tone: theme.textAccent,
    },
  ];

  const detailRows = [
    {
      label: "Daily Sales",
      value: `${formatUnits(result.averageDailySales)} units/day`,
    },
    {
      label: "Supplier Delivery Time",
      value: `${formatIndianNumber(result.leadTimeDays)} days`,
    },
    {
      label: "Sales While Waiting for Delivery",
      value: `${formatUnits(result.leadTimeDemand)} units`,
    },
    {
      label: "Extra Backup Stock",
      value: `${formatUnits(result.safetyStock)} units`,
    },
    {
      label: "Total Stock Needed",
      value:
        result.status === "no-sales-data"
          ? `${formatUnits(result.safetyStock)} units (backup only)`
          : `${formatUnits(result.targetStock)} units (${formatIndianNumber(result.desiredCoverageDays)} days + backup)`,
    },
    {
      label: "Recommended Order",
      value: `${formatUnits(result.baseRecommendedQuantity)} units`,
    },
    ...(result.minimumOrderQuantity !== null
      ? [
          {
            label: "Supplier Minimum Order Quantity (MOQ)",
            value: `${formatUnits(result.minimumOrderQuantity)} units${result.moqApplied ? " (Applied)" : ""}`,
          },
        ]
      : []),
    ...(result.packSize !== null
      ? [
          {
            label: "Supplier Pack Size / Multiple",
            value: `${formatUnits(result.packSize)} units${result.packRoundingApplied ? " (Rounded up)" : ""}`,
          },
        ]
      : []),
    {
      label: "Stock After Order Arrives",
      value: `${formatUnits(result.projectedStockAfterReorder)} units`,
    },
  ];

  return (
    <div id="smart-reorder-results" className="space-y-8" aria-live="polite">
      <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-6">
        {/* Header + Export Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E9B1C8]/70">
          <div>
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full mb-2">
              Reorder Recommendation
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] leading-snug">
              {result.productName}
            </h2>
            <p className="text-[13px] text-[#723351] mt-0.5">
              Calculated on {calculationDate}
              {result.salesInputMode === "period" && result.totalUnitsSold !== null
                ? ` · Based on ${formatUnits(result.totalUnitsSold)} units sold in ${formatIndianNumber(result.salesPeriodDays)} days`
                : ""}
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

        {/* Stock Health Status Banner */}
        <div
          role="status"
          className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3.5 ${theme.container}`}
        >
          <div className="shrink-0">
            {result.status === "stock-healthy" && (
              <CheckCircle2 className={`w-7 h-7 ${theme.iconColor}`} aria-hidden="true" />
            )}
            {result.status === "reorder-soon" && (
              <AlertTriangle className={`w-7 h-7 ${theme.iconColor}`} aria-hidden="true" />
            )}
            {result.status === "reorder-now" && (
              <XCircle className={`w-7 h-7 ${theme.iconColor}`} aria-hidden="true" />
            )}
            {result.status === "no-sales-data" && (
              <HelpCircle className={`w-7 h-7 ${theme.iconColor}`} aria-hidden="true" />
            )}
          </div>
          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${theme.badge}`}
              >
                {statusMeta.label}
              </span>
              <span className="text-[15.5px] font-bold">
                {result.status === "no-sales-data"
                  ? "No recent sales velocity available"
                  : result.finalRecommendedQuantity > 0
                  ? `Recommended Order: ${formatUnits(result.finalRecommendedQuantity)} units`
                  : "Current stock meets coverage target"}
              </span>
            </div>
            <p className="text-[13.5px] opacity-90 leading-relaxed">{statusMeta.summary}</p>
          </div>
        </div>

        {/* Optional Minimum Stock Level Alert */}
        {result.minimumStockLevel !== null && result.currentStock <= result.minimumStockLevel && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-amber-950 text-[13.5px]">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Below Minimum Stock Level:</strong> Your current stock (
              {formatUnits(result.currentStock)} units) is at or below your entered minimum stock
              level ({formatUnits(result.minimumStockLevel)} units).
            </div>
          </div>
        )}

        {/* 6 Primary Result Cards */}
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

        {/* Dynamic Recommendation Explanation + Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-[18px] font-bold text-[#371024]">
              Why We Recommend This Quantity
            </h3>
            <div className="bg-[#F9EEF3]/60 border border-[#E9B1C8] rounded-2xl p-5 space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Package className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <p className="text-[14.5px] text-[#371024] leading-relaxed font-medium">
                  {result.explanation}
                </p>
              </div>

              {(result.moqApplied || result.packRoundingApplied) && (
                <div className="rounded-xl bg-white border border-[#CC8BA6]/80 p-3.5 flex items-start gap-2.5 text-[12.5px] text-[#551F3A]">
                  <Info className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Supplier constraints applied: base need was{" "}
                    <strong>{formatUnits(result.baseRecommendedQuantity)} units</strong>
                    {result.moqApplied &&
                      `, raised to MOQ (${formatUnits(result.minimumOrderQuantity)} units)`}
                    {result.packRoundingApplied &&
                      `, rounded up to pack multiple (${formatUnits(result.packSize)} units)`}
                    .
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-[18px] font-bold text-[#371024]">Stock Planning Breakdown</h3>
            <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <tbody className="divide-y divide-[#E9B1C8]/60">
                  {detailRows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#FDF8FA]">
                      <td className="p-3.5 font-medium text-[#551F3A]">{row.label}</td>
                      <td className="p-3.5 text-right font-bold text-[#371024]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
