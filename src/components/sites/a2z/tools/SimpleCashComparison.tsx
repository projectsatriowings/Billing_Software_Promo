"use client";

import { useState } from "react";
import {
  Banknote,
  Check,
  Copy,
  CreditCard,
  Info,
  RotateCcw,
  Smartphone,
  Wallet,
} from "lucide-react";
import { formatINR } from "@/lib/tools/discountProfitEngine";

export interface DailyPaymentSummaryData {
  cashSales: number;
  upiCollections: number;
  cardCollections: number;
  totalCollections: number;
}

interface DailyPaymentSummaryProps {
  data: DailyPaymentSummaryData;
  onReset: () => void;
}

function formatShare(part: number, total: number): string {
  if (total <= 0) return "0%";
  const pct = (part / total) * 100;
  return `${pct % 1 === 0 ? pct.toFixed(0) : pct.toFixed(1)}%`;
}

function buildSimpleCopyText(data: DailyPaymentSummaryData): string {
  return [
    "Daily Payment Summary (Atriowings Tools)",
    "----------------------------------------",
    `Cash Sales: ${formatINR(data.cashSales)} (${formatShare(data.cashSales, data.totalCollections)})`,
    `UPI Collections: ${formatINR(data.upiCollections)} (${formatShare(data.upiCollections, data.totalCollections)})`,
    `Card Collections: ${formatINR(data.cardCollections)} (${formatShare(data.cardCollections, data.totalCollections)})`,
    `Total Daily Collections: ${formatINR(data.totalCollections)}`,
    "",
    "Note: Summary of daily collections by payment mode. Open Advanced Cash Reconciliation for full drawer balancing.",
  ].join("\n");
}

export function SimpleCashComparison({ data, onReset }: DailyPaymentSummaryProps) {
  const [copied, setCopied] = useState(false);

  const cashPct = data.totalCollections > 0 ? (data.cashSales / data.totalCollections) * 100 : 0;
  const upiPct =
    data.totalCollections > 0 ? (data.upiCollections / data.totalCollections) * 100 : 0;
  const cardPct =
    data.totalCollections > 0 ? (data.cardCollections / data.totalCollections) * 100 : 0;

  async function handleCopy() {
    const text = buildSimpleCopyText(data);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure silently
    }
  }

  return (
    <div
      data-tool-results
      className="scroll-mt-24 bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5"
      aria-live="polite"
    >
      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full mb-1.5">
            Daily Payment Summary
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#371024]">
            Today&rsquo;s Collection Breakdown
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

      {/* Main 4 Collection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-[#723351]">
            <span className="inline-flex items-center gap-1.5">
              <Banknote className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
              <span>Cash Sales</span>
            </span>
            <span className="text-[11.5px] font-bold text-[#904C6B]">
              {formatShare(data.cashSales, data.totalCollections)}
            </span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.cashSales)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-[#723351]">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
              <span>UPI Collections</span>
            </span>
            <span className="text-[11.5px] font-bold text-[#904C6B]">
              {formatShare(data.upiCollections, data.totalCollections)}
            </span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.upiCollections)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-[#723351]">
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
              <span>Card Collections</span>
            </span>
            <span className="text-[11.5px] font-bold text-[#904C6B]">
              {formatShare(data.cardCollections, data.totalCollections)}
            </span>
          </div>
          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
            {formatINR(data.cardCollections)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#904C6B] bg-[#371024] text-white p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#E9B1C8]">
            <Wallet className="w-4 h-4" aria-hidden="true" />
            <span>Total Daily Collections</span>
          </div>
          <div className="text-[24px] font-extrabold tabular-nums">
            {formatINR(data.totalCollections)}
          </div>
          <div className="text-[11.5px] text-[#E9B1C8]/90">Cash + UPI + Card</div>
        </div>
      </div>

      {/* Visual Payment Method Breakdown */}
      {data.totalCollections > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#551F3A]">
            <span>Payment Method Breakdown</span>
            <span className="text-[#723351]">100% of {formatINR(data.totalCollections)}</span>
          </div>
          <div
            className="h-3.5 w-full rounded-full overflow-hidden bg-[#F9EEF3] flex border border-[#E9B1C8]"
            role="img"
            aria-label={`Cash ${formatShare(data.cashSales, data.totalCollections)}, UPI ${formatShare(data.upiCollections, data.totalCollections)}, Card ${formatShare(data.cardCollections, data.totalCollections)}`}
          >
            {cashPct > 0 && (
              <div
                style={{ width: `${cashPct}%` }}
                className="bg-[#371024] h-full transition-all duration-300"
                title={`Cash: ${formatINR(data.cashSales)}`}
              />
            )}
            {upiPct > 0 && (
              <div
                style={{ width: `${upiPct}%` }}
                className="bg-[#904C6B] h-full transition-all duration-300"
                title={`UPI: ${formatINR(data.upiCollections)}`}
              />
            )}
            {cardPct > 0 && (
              <div
                style={{ width: `${cardPct}%` }}
                className="bg-[#E9B1C8] h-full transition-all duration-300"
                title={`Card: ${formatINR(data.cardCollections)}`}
              />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[#551F3A]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#371024]" aria-hidden="true" />
              Cash ({formatShare(data.cashSales, data.totalCollections)})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#904C6B]" aria-hidden="true" />
              UPI ({formatShare(data.upiCollections, data.totalCollections)})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E9B1C8] border border-[#CC8BA6]" aria-hidden="true" />
              Card ({formatShare(data.cardCollections, data.totalCollections)})
            </span>
          </div>
        </div>
      )}

      {/* Clear Scope Note */}
      <div className="rounded-2xl bg-[#F9EEF3]/75 border border-[#E9B1C8] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#551F3A] leading-relaxed">
        <Info className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Daily Payment Summary:</strong> Shows total collections by payment mode.
          Opening cash, expenses, refunds, and physical drawer cash counts are not included
          here&mdash;open <strong>Advanced Cash Reconciliation</strong> below for full drawer
          balancing.
        </p>
      </div>
    </div>
  );
}
