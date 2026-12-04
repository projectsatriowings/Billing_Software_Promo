"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  FileText,
  RotateCcw,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import {
  AmountOutputFormat,
  convertAmountToWords,
  CURRENCY_CONFIGS,
  parseAndValidateAmount,
  SupportedCurrency,
} from "@/lib/tools/amountToWordsEngine";
import {
  AMOUNT_TO_WORDS_FAQS,
  AMOUNT_TO_WORDS_STEPS,
  QUICK_EXAMPLES,
  REFERENCE_EXAMPLES,
} from "./amountToWordsContent";

const CURRENCY_ORDER: SupportedCurrency[] = ["INR", "USD", "EUR", "GBP"];

export function AmountToWordsClient() {
  const [amountInput, setAmountInput] = useState("1250");
  const [currency, setCurrency] = useState<SupportedCurrency>("INR");
  const [outputFormat, setOutputFormat] = useState<AmountOutputFormat>("standard");
  const [submittedEmptyError, setSubmittedEmptyError] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validation = useMemo(() => parseAndValidateAmount(amountInput), [amountInput]);

  const conversion = useMemo(() => {
    if (!validation.valid || !validation.parsed) return null;
    return convertAmountToWords(validation.parsed, currency, outputFormat);
  }, [validation, currency, outputFormat]);

  const activeCurrencyConfig = CURRENCY_CONFIGS[currency];

  const activeError =
    validation.error ??
    (submittedEmptyError && validation.isEmpty
      ? "Please enter an amount to convert."
      : undefined);

  function handleAmountChange(nextVal: string) {
    setAmountInput(nextVal);
    if (submittedEmptyError) {
      setSubmittedEmptyError(false);
    }
    setCopiedKey(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validation.isEmpty) {
      setSubmittedEmptyError(true);
      return;
    }
    setSubmittedEmptyError(false);
  }

  function handleReset() {
    setAmountInput("");
    setSubmittedEmptyError(false);
    setCopiedKey(null);
    setCopyError(false);
  }

  function handleSwapCurrency() {
    const idx = CURRENCY_ORDER.indexOf(currency);
    const nextCurrency = CURRENCY_ORDER[(idx + 1) % CURRENCY_ORDER.length];
    setCurrency(nextCurrency);
    setCopiedKey(null);
  }

  function handleQuickExample(rawValue: string) {
    setCurrency("INR");
    setAmountInput(rawValue);
    setSubmittedEmptyError(false);
    setCopiedKey(null);
  }

  async function handleCopyText(text: string, key = "main") {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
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
          setCopiedKey(key);
          setTimeout(() => setCopiedKey(null), 2500);
        } else {
          setCopyError(true);
        }
      } catch {
        setCopyError(true);
      }
    }
  }

  const formatOptions: { id: AmountOutputFormat; label: string; desc: string }[] = [
    {
      id: "standard",
      label: "Standard",
      desc: "Ideal for invoices & bills",
    },
    {
      id: "cheque",
      label: "Cheque Format",
      desc: "Currency name first",
    },
    {
      id: "with-paise",
      label: activeCurrencyConfig.withSubunitLabel,
      desc: "Always includes subunits",
    },
  ];

  return (
    <PageShell>
      {(openDownload) => (
        <>
          {/* Hero + Breadcrumb + Converter */}
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-18">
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
                <span className="font-semibold text-[#371024]">Amount to Words Converter</span>
              </nav>

              {/* Title & Introduction */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Amount to Words Converter
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Instantly convert numbers into words for Indian invoices, bank cheques, and
                  payment documents—with full support for Rupees, Paise, Thousands, Lakhs, and
                  Crores.
                </p>
              </div>

              {/* Converter Card */}
              <div className="max-w-[960px] mx-auto bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_-8px_rgba(55,16,36,0.1)] space-y-7">
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Amount Input */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="amountInput"
                        className="block text-[15px] font-bold text-[#371024]"
                      >
                        Enter Amount
                      </label>
                      {conversion && (
                        <span className="text-[13px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-3 py-1 rounded-full">
                          Formatted: <strong className="text-[#371024]">{conversion.formattedAmount}</strong>
                        </span>
                      )}
                    </div>

                    <div
                      className={`flex items-center border rounded-2xl overflow-hidden bg-white focus-within:ring-2 ${
                        activeError
                          ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                          : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                      }`}
                    >
                      <span className="px-4 py-3.5 bg-[#E9B1C8]/25 text-[#371024] text-[18px] font-extrabold border-r border-[#E9B1C8] shrink-0">
                        {activeCurrencyConfig.symbol}
                      </span>
                      <input
                        id="amountInput"
                        name="amountInput"
                        type="text"
                        inputMode="decimal"
                        value={amountInput}
                        onChange={(e) => handleAmountChange(e.target.value)}
                        placeholder="e.g., 125000.50"
                        aria-invalid={Boolean(activeError)}
                        aria-describedby={activeError ? "amountInput-error" : "amountInput-help"}
                        className="w-full px-4 py-3.5 text-[18px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987] placeholder:font-normal"
                      />
                    </div>

                    {activeError ? (
                      <p
                        id="amountInput-error"
                        role="alert"
                        className="text-[13px] text-red-700 font-medium"
                      >
                        {activeError}
                      </p>
                    ) : (
                      <p id="amountInput-help" className="text-[12.5px] text-[#723351]/90">
                        Supports up to 2 decimal places and values up to 99,999 Crore
                        (999,999,999,999.99). Words update automatically as you type.
                      </p>
                    )}
                  </div>

                  {/* Quick Example Buttons */}
                  <div className="space-y-2">
                    <div className="text-[12.5px] font-bold uppercase tracking-wider text-[#723351]">
                      Quick Indian Rupee Examples
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_EXAMPLES.map((ex) => {
                        const isActive =
                          currency === "INR" &&
                          amountInput.replace(/,/g, "").trim() === ex.raw;
                        return (
                          <button
                            key={ex.raw}
                            type="button"
                            onClick={() => handleQuickExample(ex.raw)}
                            className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                              isActive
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

                  {/* Currency & Output Format Options */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
                    {/* Currency Selection */}
                    <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-bold text-[#371024]">
                          Currency Selection
                        </span>
                        <button
                          type="button"
                          onClick={handleSwapCurrency}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CC8BA6] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[#551F3A] text-[12px] font-semibold transition-colors cursor-pointer"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                          <span>Swap Currency</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select currency">
                        {CURRENCY_ORDER.map((code) => {
                          const cfg = CURRENCY_CONFIGS[code];
                          const selected = currency === code;
                          return (
                            <button
                              key={code}
                              type="button"
                              onClick={() => {
                                setCurrency(code);
                                setCopiedKey(null);
                              }}
                              aria-pressed={selected}
                              className={`px-3 py-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#904C6B] border-[#904C6B] text-white shadow-xs"
                                  : "bg-white border-[#E9B1C8] text-[#371024] hover:border-[#904C6B]"
                              }`}
                            >
                              <div className="text-[13.5px] font-bold">
                                {cfg.symbol} {cfg.code}
                              </div>
                              <div
                                className={`text-[11.5px] ${
                                  selected ? "text-[#F9EEF3]" : "text-[#723351]"
                                }`}
                              >
                                {cfg.name}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Output Format Options */}
                    <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 sm:p-5 space-y-3">
                      <div className="text-[14px] font-bold text-[#371024]">
                        Output Format Style
                      </div>
                      <div
                        className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2"
                        role="group"
                        aria-label="Select output format"
                      >
                        {formatOptions.map((opt) => {
                          const selected = outputFormat === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setOutputFormat(opt.id);
                                setCopiedKey(null);
                              }}
                              aria-pressed={selected}
                              className={`px-3.5 py-2.5 rounded-xl text-left border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                selected
                                  ? "bg-[#551F3A] border-[#551F3A] text-white shadow-xs"
                                  : "bg-white border-[#E9B1C8] text-[#371024] hover:border-[#904C6B]"
                              }`}
                            >
                              <div>
                                <div className="text-[13.5px] font-bold">{opt.label}</div>
                                <div
                                  className={`text-[11.5px] ${
                                    selected ? "text-[#E9B1C8]" : "text-[#723351]"
                                  }`}
                                >
                                  {opt.desc}
                                </div>
                              </div>
                              {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Form Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span>Convert to Words</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] font-semibold text-[14.5px] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Clear / Reset</span>
                    </button>
                  </div>
                </form>

                {/* Converted Words Output */}
                <div
                  id="converted-words-output"
                  aria-live="polite"
                  className="pt-6 border-t border-[#E9B1C8]/80 space-y-5"
                >
                  {conversion ? (
                    <>
                      <div className="rounded-2xl bg-[#F9EEF3]/75 border-2 border-[#CC8BA6] p-5 sm:p-6 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#723351]">
                              Amount in Words ({activeCurrencyConfig.code} &middot;{" "}
                              {formatOptions.find((f) => f.id === outputFormat)?.label})
                            </span>
                            <div className="text-[14px] font-semibold text-[#551F3A] mt-0.5">
                              {conversion.formattedAmount} ({activeCurrencyConfig.name})
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyText(conversion.words, "main")}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
                          >
                            {copiedKey === "main" ? (
                              <Check className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <Copy className="w-4 h-4" aria-hidden="true" />
                            )}
                            <span>{copiedKey === "main" ? "Copied!" : "Copy Converted Text"}</span>
                          </button>
                        </div>

                        <p className="text-[20px] sm:text-[24px] font-extrabold text-[#371024] leading-snug bg-white border border-[#E9B1C8] rounded-xl p-4 sm:p-5">
                          {conversion.words}
                        </p>

                        {copiedKey === "main" && (
                          <p role="status" className="text-[13px] font-semibold text-emerald-700">
                            Copied converted words to clipboard.
                          </p>
                        )}
                        {copyError && (
                          <p className="text-[13px] font-medium text-red-700">
                            Clipboard access was blocked by your browser. Please select and copy the
                            text manually.
                          </p>
                        )}
                      </div>

                      {/* All 3 Formats Side-by-Side Comparison */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        {[
                          {
                            key: "standard",
                            title: "Standard Format",
                            text: conversion.standardWords,
                          },
                          {
                            key: "cheque",
                            title: "Cheque Format",
                            text: conversion.chequeWords,
                          },
                          {
                            key: "with-paise",
                            title: activeCurrencyConfig.withSubunitLabel,
                            text: conversion.withPaiseWords,
                          },
                        ].map((item) => (
                          <div
                            key={item.key}
                            className={`rounded-2xl border p-4 space-y-2 flex flex-col justify-between ${
                              outputFormat === item.key
                                ? "bg-[#FDF8FA] border-[#904C6B]"
                                : "bg-white border-[#E9B1C8]"
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#904C6B]">
                                {item.title}
                              </div>
                              <p className="text-[13.5px] font-semibold text-[#371024] leading-snug">
                                {item.text}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopyText(item.text, item.key)}
                              className="self-start inline-flex items-center gap-1 text-[12px] font-semibold text-[#723351] hover:text-[#371024] pt-1 cursor-pointer"
                            >
                              {copiedKey === item.key ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                                  <span className="text-emerald-700">Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-6 text-center text-[14px] text-[#723351]">
                      {activeError
                        ? "Fix the amount above to view converted words."
                        : "Enter an amount above or choose a quick example to convert it into words."}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Example Amounts Reference */}
          <section className="w-full bg-[#FDF8FA] py-14 md:py-18 border-t border-[#E9B1C8]">
            <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-8 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Indian Currency Examples
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  Common Rupees &amp; Paise Conversion Examples
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Click any row below to load that amount directly into the converter.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8] bg-white shadow-[0_2px_10px_rgba(55,16,36,0.03)]">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-[#371024] text-white font-bold">
                      <th className="p-4">Amount (INR)</th>
                      <th className="p-4">Converted Words (Standard)</th>
                      <th className="p-4 text-right">Try</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9B1C8]/60">
                    {REFERENCE_EXAMPLES.map((row) => (
                      <tr key={row.raw} className="hover:bg-[#F9EEF3]/60 transition-colors">
                        <td className="p-4 font-bold text-[#371024] whitespace-nowrap">
                          {row.amount}
                        </td>
                        <td className="p-4 font-medium text-[#551F3A]">{row.words}</td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              handleQuickExample(row.raw);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#F9EEF3] hover:bg-[#904C6B] text-[#723351] hover:text-white text-[12.5px] font-semibold border border-[#E9B1C8] transition-colors cursor-pointer"
                          >
                            Use
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* How to Use This Tool */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
                  Simple 4-Step Guide
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  How to Use the Amount to Words Converter
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Prepare error-free invoice totals and cheque amounts in seconds without manual
                  spelling mistakes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AMOUNT_TO_WORDS_STEPS.map((step) => (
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
                  Answers about Indian numbering (Lakhs/Crores), paise wording, cheque format, and
                  international currencies.
                </p>
              </div>

              <div className="space-y-3.5">
                {AMOUNT_TO_WORDS_FAQS.map((faq, idx) => {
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
                    Generate Compliant GST Invoices with Amount in Words Automatically
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Stop typing invoice amounts in words manually. Atriowings Billing Software automatically prints
                    paise-exact totals, GST summaries, and amount in words on every A4, A5, and
                    thermal bill.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link
                      href="/solutions/invoicing"
                      className="hover:text-white underline underline-offset-4"
                    >
                      GST &amp; Non-GST Invoicing
                    </Link>
                    <Link
                      href="/tools/discount-profit-impact-analyzer"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Discount &amp; Profit Analyzer
                    </Link>
                    <Link
                      href="/tools/daily-cash-upi-reconciliation"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Daily Cash &amp; UPI Reconciliation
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
        </>
      )}
    </PageShell>
  );
}
