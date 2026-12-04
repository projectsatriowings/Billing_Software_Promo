"use client";

import { useState } from "react";
import {
  Banknote,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Info,
  RotateCcw,
  Smartphone,
  Wallet,
} from "lucide-react";
import { formatINR } from "@/lib/tools/discountProfitEngine";

export interface SimpleComparisonData {
  cashSales: number;
  upiCollections: number;
  cardCollections: number;
  totalCollections: number;
  hasActualCash: boolean;
  actualCashInHand: number;
  cashDifference: number | null;
}

interface SimpleCashComparisonProps {
  data: SimpleComparisonData;
  onReset: () => void;
}

function buildSimpleCopyText(data: SimpleComparisonData): string {
  const lines = [
    "Simple Cash Comparison (Atriowings Tools)",
    "----------------------------------------",
    `Total Cash Sales: ${formatINR(data.cashSales)}`,
    `Total UPI Collections: ${formatINR(data.upiCollections)}`,
    `Total Card Collections: ${formatINR(data.cardCollections)}`,
    `Total Collections: ${formatINR(data.totalCollections)}`,
  ];

  if (data.hasActualCash && data.cashDifference !== null) {
    const diffLabel =
      Math.abs(data.cashDifference) < 1e-9
        ? "Matched (₹0)"
        : data.cashDifference > 0
        ? `+${formatINR(data.cashDifference)} (Extra Cash)`
        : `-${formatINR(Math.abs(data.cashDifference))} (Short Cash)`;
    lines.push(`Actual Cash in Hand: ${formatINR(data.actualCashInHand)}`);
    lines.push(`Cash Difference (Actual Cash - Cash Sales): ${diffLabel}`);
  }

  lines.push(
    "",
    "Note: Simple cash comparison only (excludes opening cash, expenses, refunds, and bank deposits). UPI & Card are digital payments."
  );
  return lines.join("\n");
}

export function SimpleCashComparison({ data, onReset }: SimpleCashComparisonProps) {
  const [copied, setCopied] = useState(false);

  const isMatched = data.cashDifference !== null && Math.abs(data.cashDifference) < 1e-9;
  const isExtra = data.cashDifference !== null && data.cashDifference > 1e-9;

  async function handleCopy() {
    const text = buildSimpleCopyText(data);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Ignore clipboard failure silently
      }
    }
  }

  return (
    <div
      className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5"
      aria-live="polite"
    >
      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full mb-1.5">
            Simple Cash Comparison
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#371024]">
            Today&rsquo;s Collection Summary
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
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
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main 4 Collection Totals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#723351]">
            <Banknote className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
            <span>Total Cash Sales</span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.cashSales)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#723351]">
            <Smartphone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
            <span>Total UPI Collections</span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.upiCollections)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#723351]">
            <CreditCard className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
            <span>Total Card Collections</span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.cardCollections)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#904C6B] bg-[#371024] text-white p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#E9B1C8]">
            <Wallet className="w-4 h-4" aria-hidden="true" />
            <span>Total Collections</span>
          </div>
          <div className="text-[24px] font-extrabold tabular-nums">
            {formatINR(data.totalCollections)}
          </div>
          <div className="text-[11.5px] text-[#E9B1C8]/90">Cash + UPI + Card</div>
        </div>
      </div>

      {/* Optional Actual Cash in Hand Comparison */}
      {data.hasActualCash && data.cashDifference !== null && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-2xl border border-[#E9B1C8] bg-white p-4 space-y-1">
            <div className="text-[12.5px] font-semibold text-[#723351]">Actual Cash in Hand</div>
            <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
              {formatINR(data.actualCashInHand)}
            </div>
            <div className="text-[12px] text-[#723351]/85">Physical cash counted in drawer</div>
          </div>

          <div
            className={`rounded-2xl border p-4 space-y-1 ${
              isMatched
                ? "border-emerald-200 bg-emerald-50/70"
                : isExtra
                ? "border-amber-200 bg-amber-50/70"
                : "border-red-200 bg-red-50/70"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-[#371024]">
                Cash Difference
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${
                  isMatched
                    ? "bg-emerald-100 text-emerald-800"
                    : isExtra
                    ? "bg-amber-100 text-amber-900"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {isMatched && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                {isMatched ? "Matched" : isExtra ? "Extra Cash" : "Short Cash"}
              </span>
            </div>
            <div
              className={`text-[22px] font-extrabold tabular-nums ${
                isMatched ? "text-emerald-800" : isExtra ? "text-amber-900" : "text-red-800"
              }`}
            >
              {isMatched
                ? formatINR(0)
                : isExtra
                ? `+${formatINR(data.cashDifference)}`
                : `-${formatINR(Math.abs(data.cashDifference))}`}
            </div>
            <div className="text-[12px] text-[#551F3A]/85">
              Actual Cash in Hand &minus; Cash Sales
            </div>
          </div>
        </div>
      )}

      {/* Clear Scope & Digital Payment Notes */}
      <div className="rounded-2xl bg-[#F9EEF3]/75 border border-[#E9B1C8] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#551F3A] leading-relaxed">
        <Info className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5">
          <p>
            <strong>Simple cash comparison:</strong> Opening cash, expenses, refunds, and bank
            deposits are not included here. Open <strong>Advanced Cash Reconciliation</strong> below
            for full drawer balancing.
          </p>
          <p className="text-[#723351]">
            UPI and Card collections are digital payments and are not expected in your physical cash
            drawer.
          </p>
        </div>
      </div>
    </div>
  );
}
