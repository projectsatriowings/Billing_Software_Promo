"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Banknote,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  Info,
  Printer,
  Smartphone,
  XCircle,
} from "lucide-react";
import {
  buildReconciliationCopyText,
  DailyReconciliationResult,
  formatDisplayDate,
} from "@/lib/tools/dailyReconciliationEngine";
import { downloadDailyReconciliationPdf } from "@/lib/tools/dailyReconciliationPdf";
import { formatIndianNumber, formatINR } from "@/lib/tools/discountProfitEngine";

interface DailyReconciliationResultsProps {
  result: DailyReconciliationResult;
}

export function DailyReconciliationResults({ result }: DailyReconciliationResultsProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const dateLabel = formatDisplayDate(result.reconciliationDate);
  const isAllMatched = result.overallStatus === "matched";

  const cashStatusBadge =
    result.cashStatus === "matched"
      ? {
          label: "Matched",
          classes: "bg-emerald-50 text-emerald-800 border-emerald-200",
          accent: "text-emerald-700",
        }
      : result.cashStatus === "surplus"
      ? {
          label: `Surplus (+${formatINR(result.cashDifference)})`,
          classes: "bg-amber-50 text-amber-900 border-amber-200",
          accent: "text-amber-800",
        }
      : {
          label: `Shortage (-${formatINR(Math.abs(result.cashDifference))})`,
          classes: "bg-red-50 text-red-800 border-red-200",
          accent: "text-red-700",
        };

  const upiStatusBadge =
    result.upiStatus === "matched"
      ? {
          label: "Matched",
          classes: "bg-emerald-50 text-emerald-800 border-emerald-200",
          accent: "text-emerald-700",
        }
      : {
          label: "Difference",
          classes: "bg-red-50 text-red-800 border-red-200",
          accent: "text-red-700",
        };

  const cardStatusBadge =
    result.cardStatus === "matched"
      ? {
          label: "Matched",
          classes: "bg-emerald-50 text-emerald-800 border-emerald-200",
          accent: "text-emerald-700",
        }
      : {
          label: "Difference",
          classes: "bg-red-50 text-red-800 border-red-200",
          accent: "text-red-700",
        };

  async function handleCopy() {
    const text = buildReconciliationCopyText(result);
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
    downloadDailyReconciliationPdf(result);
  }

  function handlePrint() {
    window.print();
  }

  const cashSummaryRows = [
    { label: "Opening Cash Balance", value: formatINR(result.openingCash), type: "neutral" },
    { label: "Cash Sales (+)", value: formatINR(result.cashSales), type: "neutral" },
    {
      label: "Additional Cash Received (+)",
      value: formatINR(result.additionalCashReceived),
      type: "neutral",
    },
    { label: "Cash Expenses (−)", value: formatINR(result.cashExpenses), type: "neutral" },
    { label: "Cash Refunds (−)", value: formatINR(result.cashRefunds), type: "neutral" },
    {
      label: "Cash Deposited into Bank (−)",
      value: formatINR(result.cashDepositedToBank),
      type: "neutral",
    },
    {
      label: "Cash Withdrawn from Drawer (+)",
      value: formatINR(result.cashWithdrawnFromDrawer),
      type: "neutral",
    },
    {
      label: "Expected Closing Cash",
      value: formatINR(result.expectedClosingCash),
      type: "highlight",
    },
    {
      label: "Actual Closing Cash",
      value: formatINR(result.actualClosingCash),
      type: "highlight",
    },
    {
      label: "Cash Difference",
      value: formatINR(result.cashDifference),
      type: "difference",
    },
  ];

  return (
    <div id="daily-reconciliation-results" className="space-y-8" aria-live="polite">
      {/* Main Summary & Export Card */}
      <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E9B1C8]/70">
          <div>
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full mb-2">
              Final Daily Summary
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] leading-snug">
              {result.businessName}
            </h2>
            <p className="text-[13px] text-[#723351] mt-0.5">
              Reconciliation Date: <strong className="text-[#371024]">{dateLabel}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(114,51,81,0.22)] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Daily Report</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Report</span>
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
              <span>{copied ? "Copied!" : "Copy Summary"}</span>
            </button>
          </div>
        </div>

        {copyError && (
          <p className="text-[13px] text-red-700 font-medium print:hidden">
            Clipboard access was blocked by your browser. Please use Download Daily Report or Print
            Report.
          </p>
        )}

        {/* Overall Reconciliation Status */}
        <div
          role="status"
          className={`rounded-2xl border p-5 space-y-4 ${
            isAllMatched
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : "bg-amber-50 border-amber-200 text-amber-950"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="shrink-0">
              {isAllMatched ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-700" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-7 h-7 text-amber-700" aria-hidden="true" />
              )}
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white ${
                    isAllMatched ? "bg-emerald-600" : "bg-amber-600"
                  }`}
                >
                  {isAllMatched ? "All Matched" : "Attention Required"}
                </span>
                <span className="text-[16px] font-bold">
                  {isAllMatched
                    ? "All Cash, UPI & Card collections match recorded sales"
                    : "One or more payment methods have an unresolved difference"}
                </span>
              </div>
              <p className="text-[13.5px] opacity-90 leading-relaxed">
                {isAllMatched
                  ? "Your closing cash drawer balance, UPI collections, and card terminal totals match your recorded sales with zero discrepancies."
                  : `Requires review: ${result.attentionItems.join(" • ")}. Check individual cards below for details.`}
              </p>
            </div>
          </div>

          {/* Separate Payment Method Status Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-black/10">
            <div className="bg-white/90 border border-[#E9B1C8] rounded-xl px-4 py-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#371024]">
                <Banknote className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                <span>Cash</span>
              </span>
              <span
                className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full border ${cashStatusBadge.classes}`}
              >
                {result.cashStatus === "matched"
                  ? "Matched"
                  : result.cashStatus === "surplus"
                  ? "Surplus"
                  : "Shortage"}
              </span>
            </div>

            <div className="bg-white/90 border border-[#E9B1C8] rounded-xl px-4 py-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#371024]">
                <Smartphone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                <span>UPI</span>
              </span>
              <span
                className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full border ${upiStatusBadge.classes}`}
              >
                {upiStatusBadge.label}
              </span>
            </div>

            <div className="bg-white/90 border border-[#E9B1C8] rounded-xl px-4 py-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#371024]">
                <CreditCard className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                <span>Card</span>
              </span>
              <span
                className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full border ${cardStatusBadge.classes}`}
              >
                {cardStatusBadge.label}
              </span>
            </div>
          </div>
        </div>

        {/* Total Daily Collections */}
        <div className="space-y-3">
          <h3 className="text-[18px] font-bold text-[#371024]">Total Daily Collections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1">
              <div className="text-[12.5px] font-semibold text-[#723351]">
                Total Recorded Collections
              </div>
              <div className="text-[24px] sm:text-[26px] font-extrabold text-[#371024]">
                {formatINR(result.totalRecordedCollections)}
              </div>
              <div className="text-[12.5px] text-[#551F3A]/80">
                Cash Sales ({formatINR(result.cashSales)}) + Recorded UPI (
                {formatINR(result.recordedUpiSales)}) + Recorded Card (
                {formatINR(result.recordedCardSales)})
              </div>
            </div>

            <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1">
              <div className="text-[12.5px] font-semibold text-[#723351]">
                Total Actual Collections
              </div>
              <div className="text-[24px] sm:text-[26px] font-extrabold text-[#371024]">
                {formatINR(result.totalActualCollections)}
              </div>
              <div className="text-[12.5px] text-[#551F3A]/80">
                Counted Cash Sales ({formatINR(result.actualCashSalesCounted)}) + Actual UPI (
                {formatINR(result.actualUpiCollections)}) + Actual Card (
                {formatINR(result.actualCardCollections)})
              </div>
            </div>

            <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1">
              <div className="text-[12.5px] font-semibold text-[#723351]">
                Net Daily Collection Difference
              </div>
              <div
                className={`text-[24px] sm:text-[26px] font-extrabold ${
                  Math.abs(result.totalCollectionDifference) < 1e-9
                    ? "text-emerald-700"
                    : result.totalCollectionDifference > 0
                    ? "text-amber-800"
                    : "text-red-700"
                }`}
              >
                {formatINR(result.totalCollectionDifference)}
              </div>
              <div className="text-[12.5px] text-[#551F3A]/80">
                Actual minus recorded sales across Cash, UPI &amp; Card
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#F9EEF3]/70 border border-[#E9B1C8] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#551F3A]">
            <Info className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>No double-counting:</strong> Total collections include daily Cash, UPI, and Card
              sales only. Opening cash float, additional cash received, expenses, refunds, bank
              deposits, and pending settlements are tracked separately in the breakdown below.
            </span>
          </div>
        </div>
      </div>

      {/* Cash Summary & Digital Payment Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cash Summary */}
        <div className="lg:col-span-6 bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-5">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/70">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center">
                <Banknote className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[19px] font-bold text-[#371024]">Cash Summary</h3>
            </div>
            <span
              className={`text-[12px] font-bold px-3 py-1 rounded-full border ${cashStatusBadge.classes}`}
            >
              {cashStatusBadge.label}
            </span>
          </div>

          {/* Highlight Expected vs Actual */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4">
              <div className="text-[12px] font-semibold text-[#723351]">Expected Closing Cash</div>
              <div className="text-[22px] font-extrabold text-[#371024] mt-0.5">
                {formatINR(result.expectedClosingCash)}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4">
              <div className="text-[12px] font-semibold text-[#723351]">Actual Closing Cash</div>
              <div className="text-[22px] font-extrabold text-[#371024] mt-0.5">
                {formatINR(result.actualClosingCash)}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <tbody className="divide-y divide-[#E9B1C8]/60">
                {cashSummaryRows.map((row) => (
                  <tr
                    key={row.label}
                    className={
                      row.type === "difference"
                        ? "bg-[#F9EEF3]"
                        : row.type === "highlight"
                        ? "bg-[#FDF8FA]"
                        : ""
                    }
                  >
                    <td
                      className={`p-3 ${
                        row.type !== "neutral"
                          ? "font-bold text-[#371024]"
                          : "font-medium text-[#551F3A]"
                      }`}
                    >
                      {row.label}
                    </td>
                    <td
                      className={`p-3 text-right font-bold ${
                        row.type === "difference" ? cashStatusBadge.accent : "text-[#371024]"
                      }`}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Digital Payment Summary (UPI + Card) */}
        <div className="lg:col-span-6 space-y-6">
          {/* UPI Card */}
          <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#E9B1C8]/70">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[19px] font-bold text-[#371024]">UPI Payment Summary</h3>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[12px] font-bold px-3 py-1 rounded-full border ${upiStatusBadge.classes}`}
              >
                {result.upiStatus === "matched" ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{upiStatusBadge.label}</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8]/80 p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">Recorded UPI Sales</div>
                <div className="text-[17px] font-extrabold text-[#371024] mt-0.5">
                  {formatINR(result.recordedUpiSales)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8]/80 p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">Actual Collections</div>
                <div className="text-[17px] font-extrabold text-[#371024] mt-0.5">
                  {formatINR(result.actualUpiCollections)}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#F9EEF3] border border-[#E9B1C8] p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">
                  Collection Difference
                </div>
                <div className={`text-[17px] font-extrabold mt-0.5 ${upiStatusBadge.accent}`}>
                  {formatINR(result.upiCollectionDifference)}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#551F3A] pt-1">
              <span>
                UPI Refunds: <strong className="text-[#371024]">{formatINR(result.upiRefunds)}</strong>
              </span>
              {result.upiStatus === "difference" && (
                <span className="text-red-700 font-semibold">
                  {result.upiCollectionDifference < 0
                    ? `${formatINR(Math.abs(result.upiCollectionDifference))} lower than recorded UPI sales`
                    : `${formatINR(result.upiCollectionDifference)} higher than recorded UPI sales`}
                </span>
              )}
            </div>

            {result.upiSettlementAmount !== null && (
              <div className="rounded-2xl bg-[#FDF8FA] border border-[#CC8BA6]/70 p-4 space-y-1 text-[13px]">
                <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#371024]">
                  <span>Separate UPI Bank Settlement Comparison</span>
                  <span>{formatINR(result.upiSettlementAmount)}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#723351]">
                  <span>Variance vs. Actual UPI Collections (timing / fees):</span>
                  <span className="font-bold text-[#371024]">
                    {formatINR(result.upiSettlementDifference ?? 0)}
                  </span>
                </div>
                <p className="text-[12px] text-[#551F3A]/80">
                  Shown separately for settlement tracking—pending bank settlements or fees are not
                  counted as collection shortages.
                </p>
              </div>
            )}
          </div>

          {/* Card Payment Card */}
          <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#E9B1C8]/70">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[19px] font-bold text-[#371024]">Card Payment Summary</h3>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[12px] font-bold px-3 py-1 rounded-full border ${cardStatusBadge.classes}`}
              >
                {result.cardStatus === "matched" ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{cardStatusBadge.label}</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8]/80 p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">
                  Recorded Card Sales
                </div>
                <div className="text-[17px] font-extrabold text-[#371024] mt-0.5">
                  {formatINR(result.recordedCardSales)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8]/80 p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">Actual Collections</div>
                <div className="text-[17px] font-extrabold text-[#371024] mt-0.5">
                  {formatINR(result.actualCardCollections)}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#F9EEF3] border border-[#E9B1C8] p-3.5">
                <div className="text-[11.5px] font-semibold text-[#723351]">
                  Collection Difference
                </div>
                <div className={`text-[17px] font-extrabold mt-0.5 ${cardStatusBadge.accent}`}>
                  {formatINR(result.cardCollectionDifference)}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#551F3A] pt-1">
              <span>
                Card Refunds:{" "}
                <strong className="text-[#371024]">{formatINR(result.cardRefunds)}</strong>
              </span>
              {result.cardStatus === "difference" && (
                <span className="text-red-700 font-semibold">
                  {result.cardCollectionDifference < 0
                    ? `${formatINR(Math.abs(result.cardCollectionDifference))} lower than recorded card sales`
                    : `${formatINR(result.cardCollectionDifference)} higher than recorded card sales`}
                </span>
              )}
            </div>

            {result.cardSettlementAmount !== null && (
              <div className="rounded-2xl bg-[#FDF8FA] border border-[#CC8BA6]/70 p-4 space-y-1 text-[13px]">
                <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#371024]">
                  <span>Separate Card Bank Settlement Comparison</span>
                  <span>{formatINR(result.cardSettlementAmount)}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#723351]">
                  <span>Variance vs. Actual Card Collections (MDR / settlement cycle):</span>
                  <span className="font-bold text-[#371024]">
                    {formatINR(result.cardSettlementDifference ?? 0)}
                  </span>
                </div>
                <p className="text-[12px] text-[#551F3A]/80">
                  Shown separately for bank reconciliation—gateway fees or settlement delays are
                  not classified as business losses.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Optional Denomination Breakdown in Results */}
      {result.hasDenominations && (
        <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[18px] font-bold text-[#371024]">
                End-of-Day Cash Denomination Breakdown
              </h3>
              <p className="text-[13px] text-[#723351]">
                Physical notes and coins counted in the cash drawer.
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#F9EEF3] border border-[#E9B1C8] text-[14px] font-bold text-[#371024]">
              Total Physical Cash: {formatINR(result.totalPhysicalCash)}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {result.denominationRows
              .filter((r) => r.quantity > 0)
              .map((row) => (
                <div
                  key={row.denomination}
                  className="flex items-center justify-between rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] px-4 py-2.5 text-[13.5px]"
                >
                  <span className="font-semibold text-[#551F3A]">
                    ₹{row.denomination} &times; {formatIndianNumber(row.quantity)}
                  </span>
                  <span className="font-bold text-[#371024]">{formatINR(row.total)}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
