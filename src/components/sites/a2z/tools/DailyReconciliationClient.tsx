"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Calculator,
  ChevronDown,
  Coins,
  CreditCard,
  RotateCcw,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import {
  calculateDenominationBreakdown,
  calculateDailyReconciliation,
  createEmptyDenominationFormCounts,
  DailyReconciliationFormValues,
  DailyReconciliationResult,
  DENOMINATIONS,
  DenominationValue,
  getTodayLocalDateISO,
  ReconciliationFieldErrorKey,
  ReconciliationFormErrors,
  validateDailyReconciliationForm,
} from "@/lib/tools/dailyReconciliationEngine";
import { formatINR } from "@/lib/tools/discountProfitEngine";
import { RECONCILIATION_FAQS, RECONCILIATION_STEPS } from "./dailyReconciliationContent";
import { DailyReconciliationResults } from "./DailyReconciliationResults";
import { DailyPaymentSummaryData, SimpleCashComparison } from "./SimpleCashComparison";

function createInitialForm(dateValue = ""): DailyReconciliationFormValues {
  return {
    businessName: "",
    reconciliationDate: dateValue,
    openingCash: "",
    cashSales: "",
    additionalCashReceived: "",
    cashExpenses: "",
    cashRefunds: "",
    cashDepositedToBank: "",
    cashWithdrawnFromDrawer: "",
    actualClosingCash: "",
    denominations: createEmptyDenominationFormCounts(),
    recordedUpiSales: "",
    actualUpiCollections: "",
    upiRefunds: "",
    upiSettlementAmount: "",
    recordedCardSales: "",
    actualCardCollections: "",
    cardRefunds: "",
    cardSettlementAmount: "",
  };
}

interface MoneyFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helpText: string;
  error?: string;
  optional?: boolean;
  required?: boolean;
  large?: boolean;
}

function MoneyField({
  id,
  label,
  value,
  onChange,
  placeholder = "0",
  helpText,
  error,
  optional = false,
  required = false,
  large = false,
}: MoneyFieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className={`block font-semibold text-[#371024] ${large ? "text-[15px]" : "text-[14px]"}`}
      >
        {label}
        {required && (
          <span className="text-[#904C6B] ml-1" aria-hidden="true">
            *
          </span>
        )}{" "}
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
        <span
          className={`bg-[#E9B1C8]/20 text-[#551F3A] font-semibold border-r border-[#E9B1C8] ${
            large ? "px-4 py-3 text-[16px]" : "px-3.5 py-2.5 text-[14px]"
          }`}
        >
          ₹
        </span>
        <input
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-help`}
          className={`w-full outline-none text-[#371024] placeholder:text-[#AE6987] ${
            large ? "px-4 py-3 text-[16px] sm:text-[17px] font-semibold" : "px-3.5 py-2.5 text-[14.5px]"
          }`}
        />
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

const emptySubscribe = () => () => {};

export function DailyReconciliationClient() {
  const clientTodayISO = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateISO(),
    () => ""
  );
  const [form, setForm] = useState<DailyReconciliationFormValues>(() => createInitialForm(""));
  const [errors, setErrors] = useState<ReconciliationFormErrors>({});
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [denominationOpen, setDenominationOpen] = useState(false);
  const [result, setResult] = useState<DailyReconciliationResult | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const effectiveDateValue = form.reconciliationDate || clientTodayISO;

  const denominationLive = useMemo(
    () => calculateDenominationBreakdown(form.denominations),
    [form.denominations]
  );

  const openingCashPreview = useMemo(() => {
    const parsed = Number(form.openingCash.trim());
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }, [form.openingCash]);

  const simpleComparison = useMemo<{
    hasAnyInput: boolean;
    data: DailyPaymentSummaryData;
    fieldErrors: Partial<Record<"cashSales" | "actualUpiCollections" | "actualCardCollections", string>>;
  }>(() => {
    const parseSimple = (raw: string, label: string) => {
      const trimmed = raw.trim();
      if (trimmed === "") return { hasValue: false, value: 0, error: undefined };
      const num = Number(trimmed);
      if (!Number.isFinite(num) || num < 0) {
        return { hasValue: true, value: 0, error: `${label} cannot be negative.` };
      }
      return { hasValue: true, value: Math.round((num + Number.EPSILON) * 100) / 100, error: undefined };
    };

    const cash = parseSimple(form.cashSales, "Cash Sales");
    const upi = parseSimple(form.actualUpiCollections, "UPI Collections");
    const card = parseSimple(form.actualCardCollections, "Card Collections");

    const fieldErrors: Partial<
      Record<"cashSales" | "actualUpiCollections" | "actualCardCollections", string>
    > = {};
    if (cash.error) fieldErrors.cashSales = cash.error;
    if (upi.error) fieldErrors.actualUpiCollections = upi.error;
    if (card.error) fieldErrors.actualCardCollections = card.error;

    const totalCollections = Math.round((cash.value + upi.value + card.value + Number.EPSILON) * 100) / 100;

    return {
      hasAnyInput: cash.hasValue || upi.hasValue || card.hasValue,
      fieldErrors,
      data: {
        cashSales: cash.value,
        upiCollections: upi.value,
        cardCollections: card.value,
        totalCollections,
      },
    };
  }, [form.cashSales, form.actualUpiCollections, form.actualCardCollections]);

  function clearError(field: ReconciliationFieldErrorKey) {
    if (errors[field] || errors.general) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        delete next.general;
        return next;
      });
    }
  }

  function updateField<K extends Exclude<keyof DailyReconciliationFormValues, "denominations">>(
    field: K,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "businessName") {
      clearError(field as ReconciliationFieldErrorKey);
    }
  }

  function updateDenomination(denom: DenominationValue, value: string) {
    setForm((prev) => ({
      ...prev,
      denominations: {
        ...prev.denominations,
        [denom]: value,
      },
    }));
    clearError("denominations");
  }

  function handleApplyPhysicalCash() {
    setForm((prev) => ({
      ...prev,
      actualClosingCash: String(denominationLive.totalPhysicalCash),
    }));
    clearError("actualClosingCash");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const effectiveForm: DailyReconciliationFormValues = {
      ...form,
      reconciliationDate: effectiveDateValue || getTodayLocalDateISO(),
    };
    const validation = validateDailyReconciliationForm(effectiveForm);
    if (!validation.valid || !validation.parsed) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setResult(calculateDailyReconciliation(validation.parsed));
  }

  function handleReset() {
    setForm(createInitialForm(getTodayLocalDateISO()));
    setErrors({});
    setResult(null);
  }

  function handleLoadSample() {
    const today = getTodayLocalDateISO();
    const sample: DailyReconciliationFormValues = {
      businessName: "Atriowings Retail Store",
      reconciliationDate: today,
      openingCash: "5000",
      cashSales: "10000",
      additionalCashReceived: "1000",
      cashExpenses: "2000",
      cashRefunds: "500",
      cashDepositedToBank: "3000",
      cashWithdrawnFromDrawer: "0",
      actualClosingCash: "10500",
      denominations: {
        500: "15",
        200: "10",
        100: "10",
        50: "",
        20: "",
        10: "",
        5: "",
        2: "",
        1: "",
      },
      recordedUpiSales: "15000",
      actualUpiCollections: "15000",
      upiRefunds: "0",
      upiSettlementAmount: "",
      recordedCardSales: "5000",
      actualCardCollections: "5000",
      cardRefunds: "0",
      cardSettlementAmount: "",
    };
    setForm(sample);
    setErrors({});
    const validation = validateDailyReconciliationForm(sample);
    if (validation.valid && validation.parsed) {
      setResult(calculateDailyReconciliation(validation.parsed));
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
              Daily Cash &amp; UPI Reconciliation Report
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
                <span className="font-semibold text-[#371024]">
                  Daily Cash &amp; UPI Reconciliation
                </span>
              </nav>

              {/* Title & Subtitle */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Daily Cash &amp; UPI Reconciliation
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Check your daily cash, UPI, and card collections in seconds. Open advanced mode
                  anytime for full drawer reconciliation.
                </p>
              </div>

              {/* Calculator Form */}
              <form onSubmit={handleSubmit} noValidate className="max-w-[980px] mx-auto space-y-6">
                {/* Primary Simplified Interface (Only 4 Fields) */}
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                    <div>
                      <h2 className="text-[20px] sm:text-[22px] font-bold text-[#371024]">
                        Quick Daily Sales &amp; Cash Check
                      </h2>
                      <p className="text-[13px] text-[#723351]">
                        Enter today&rsquo;s sales and collections. Totals calculate automatically.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      {simpleComparison.hasAnyInput &&
                        Object.keys(simpleComparison.fieldErrors).length === 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              document
                                .querySelector("[data-tool-results]")
                                ?.scrollIntoView({ behavior: "smooth", block: "start" })
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
                          >
                            <span>View Result &darr;</span>
                          </button>
                        )}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <MoneyField
                      id="cashSales"
                      label="Cash Sales (₹)"
                      value={form.cashSales}
                      onChange={(v) => updateField("cashSales", v)}
                      placeholder="e.g., 5000"
                      helpText="Total cash received from sales today."
                      error={simpleComparison.fieldErrors.cashSales || errors.cashSales}
                      required
                      large
                    />
                    <MoneyField
                      id="actualUpiCollections"
                      label="UPI Collections (₹)"
                      value={form.actualUpiCollections}
                      onChange={(v) => updateField("actualUpiCollections", v)}
                      placeholder="e.g., 8000"
                      helpText="Total received via PhonePe, GPay, Paytm, or UPI."
                      error={
                        simpleComparison.fieldErrors.actualUpiCollections ||
                        errors.actualUpiCollections
                      }
                      required
                      large
                    />
                    <MoneyField
                      id="actualCardCollections"
                      label="Card Collections (₹)"
                      value={form.actualCardCollections}
                      onChange={(v) => updateField("actualCardCollections", v)}
                      placeholder="e.g., 2000"
                      helpText="Total received via debit or credit card machine."
                      error={
                        simpleComparison.fieldErrors.actualCardCollections ||
                        errors.actualCardCollections
                      }
                      optional
                      large
                    />
                  </div>
                </div>

                {/* Live Simple Cash Comparison Results */}
                {simpleComparison.hasAnyInput &&
                  Object.keys(simpleComparison.fieldErrors).length === 0 && (
                    <SimpleCashComparison data={simpleComparison.data} onReset={handleReset} />
                  )}

                {/* Collapsible Advanced Cash Reconciliation (Collapsed Initially) */}
                <div className="bg-white border border-[#E9B1C8] rounded-3xl shadow-[0_10px_28px_-8px_rgba(55,16,36,0.06)] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setAdvancedOpen((prev) => !prev)}
                    aria-expanded={advancedOpen}
                    className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[18px] sm:text-[19px] font-bold text-[#371024]">
                          Advanced Cash Reconciliation
                        </span>
                        <span className="text-[12px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full">
                          Optional
                        </span>
                      </div>
                      <p className="text-[13px] text-[#723351] mt-1">
                        Add opening cash, expenses, refunds, bank deposits, note counter, and
                        UPI/Card settlement details.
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
                      {/* Top Action Bar for Advanced Mode */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E9B1C8] rounded-2xl px-5 py-3.5">
                        <p className="text-[13px] text-[#723351]">
                          Leave unused optional fields blank to treat them as ₹0.
                        </p>
                        <button
                          type="button"
                          onClick={handleLoadSample}
                          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-2 rounded-xl bg-[#F9EEF3] hover:bg-[#E9B1C8]/45 border border-[#E9B1C8] text-[#723351] text-[12.5px] font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                          <span>Load Example Day</span>
                        </button>
                      </div>

                      {/* Business & Daily Details */}
                      <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-4">
                        <div>
                          <h3 className="text-[17px] font-bold text-[#371024]">
                            Business &amp; Daily Details
                          </h3>
                          <p className="text-[12.5px] text-[#723351]">
                            Set your store name, reconciliation date, and opening drawer cash.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="businessName"
                              className="block text-[14px] font-semibold text-[#371024]"
                            >
                              Business Name{" "}
                              <span className="text-[12.5px] font-normal text-[#723351]">
                                (Optional)
                              </span>
                            </label>
                            <input
                              id="businessName"
                              name="businessName"
                              type="text"
                              value={form.businessName}
                              onChange={(e) => updateField("businessName", e.target.value)}
                              placeholder="e.g., Shree Krishna Store"
                              className="w-full px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                            />
                            <p className="text-[12px] text-[#723351]/90">
                              Printed on your summary and daily PDF report.
                            </p>
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="reconciliationDate"
                              className="block text-[14px] font-semibold text-[#371024]"
                            >
                              Date
                            </label>
                            <input
                              id="reconciliationDate"
                              name="reconciliationDate"
                              type="date"
                              value={effectiveDateValue}
                              onChange={(e) => updateField("reconciliationDate", e.target.value)}
                              aria-invalid={Boolean(errors.reconciliationDate)}
                              className={`w-full px-4 py-2.5 rounded-xl border text-[14.5px] text-[#371024] outline-none focus:ring-2 ${
                                errors.reconciliationDate
                                  ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
                                  : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                              }`}
                            />
                            {errors.reconciliationDate ? (
                              <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                                {errors.reconciliationDate}
                              </p>
                            ) : (
                              <p className="text-[12px] text-[#723351]/90">
                                Defaults to today&rsquo;s local date.
                              </p>
                            )}
                          </div>

                          <MoneyField
                            id="openingCash"
                            label="Opening Cash"
                            value={form.openingCash}
                            onChange={(v) => updateField("openingCash", v)}
                            placeholder="e.g., 5000"
                            helpText="Cash in the drawer at the start of the day."
                            error={errors.openingCash}
                            optional
                          />
                        </div>
                      </div>

                      {/* Detailed Cash Movements & Denomination Counter */}
                      <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E9B1C8]/60">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                              <Banknote className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="text-[17px] font-bold text-[#371024]">
                                Cash Drawer Adjustments
                              </h3>
                              <p className="text-[12.5px] text-[#723351]">
                                Cash Sales and Actual Cash in Hand are synced from above.
                              </p>
                            </div>
                          </div>
                          <div className="text-[12.5px] font-semibold text-[#551F3A] bg-[#F9EEF3] border border-[#E9B1C8] px-3.5 py-1.5 rounded-xl shrink-0">
                            Opening Cash:{" "}
                            <strong className="text-[#371024]">
                              {formatINR(openingCashPreview)}
                            </strong>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <MoneyField
                            id="additionalCashReceived"
                            label="Additional Cash Received"
                            value={form.additionalCashReceived}
                            onChange={(v) => updateField("additionalCashReceived", v)}
                            placeholder="e.g., 1000"
                            helpText="Customer credit dues collected or extra cash added."
                            error={errors.additionalCashReceived}
                            optional
                          />
                          <MoneyField
                            id="cashExpenses"
                            label="Cash Expenses"
                            value={form.cashExpenses}
                            onChange={(v) => updateField("cashExpenses", v)}
                            placeholder="e.g., 2000"
                            helpText="Petty cash, tea/snacks, courier, or store expenses."
                            error={errors.cashExpenses}
                            optional
                          />
                          <MoneyField
                            id="cashRefunds"
                            label="Cash Refunds"
                            value={form.cashRefunds}
                            onChange={(v) => updateField("cashRefunds", v)}
                            placeholder="e.g., 500"
                            helpText="Cash returned to customers for returns or cancellations."
                            error={errors.cashRefunds}
                            optional
                          />
                          <MoneyField
                            id="cashDepositedToBank"
                            label="Bank Deposits"
                            value={form.cashDepositedToBank}
                            onChange={(v) => updateField("cashDepositedToBank", v)}
                            placeholder="e.g., 3000"
                            helpText="Cash removed from drawer for bank deposit or safe drop."
                            error={errors.cashDepositedToBank}
                            optional
                          />
                          <MoneyField
                            id="cashWithdrawnFromDrawer"
                            label="Cash Withdrawals"
                            value={form.cashWithdrawnFromDrawer}
                            onChange={(v) => updateField("cashWithdrawnFromDrawer", v)}
                            placeholder="0"
                            helpText="Cash brought into the drawer from bank/ATM for change."
                            error={errors.cashWithdrawnFromDrawer}
                            optional
                          />
                          <MoneyField
                            id="actualClosingCash"
                            label="Actual Closing Cash"
                            value={form.actualClosingCash}
                            onChange={(v) => updateField("actualClosingCash", v)}
                            placeholder="e.g., 10500"
                            helpText="Physical cash counted in the drawer at closing time."
                            error={errors.actualClosingCash}
                            optional
                          />
                        </div>

                        {/* Cash Denomination Counter */}
                        <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setDenominationOpen((prev) => !prev)}
                            aria-expanded={denominationOpen}
                            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F9EEF3]/80 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-lg bg-[#E9B1C8]/40 text-[#904C6B] flex items-center justify-center shrink-0">
                                <Coins className="w-4.5 h-4.5" aria-hidden="true" />
                              </span>
                              <div>
                                <div className="text-[15px] font-bold text-[#371024]">
                                  Cash Denomination Counter{" "}
                                  <span className="text-[12.5px] font-normal text-[#723351]">
                                    (Optional)
                                  </span>
                                </div>
                                <div className="text-[12.5px] text-[#723351]">
                                  Count notes &amp; coins (₹500 to ₹1) &mdash; Physical Total:{" "}
                                  <strong className="text-[#371024]">
                                    {formatINR(denominationLive.totalPhysicalCash)}
                                  </strong>
                                </div>
                              </div>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 text-[#904C6B] shrink-0 transition-transform duration-200 ${
                                denominationOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {denominationOpen && (
                            <div className="px-5 pb-5 pt-4 border-t border-[#E9B1C8]/70 bg-white space-y-4">
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {DENOMINATIONS.map((denom) => {
                                  const rawQty = form.denominations[denom];
                                  const row = denominationLive.rows.find(
                                    (r) => r.denomination === denom
                                  );
                                  const rowTotal = row ? row.total : 0;
                                  return (
                                    <div
                                      key={denom}
                                      className="flex items-center justify-between gap-2.5 rounded-xl border border-[#E9B1C8] bg-[#FDF8FA] px-3.5 py-2.5"
                                    >
                                      <label
                                        htmlFor={`denom-${denom}`}
                                        className="text-[14px] font-bold text-[#371024] w-14 shrink-0"
                                      >
                                        ₹{denom}
                                      </label>
                                      <span className="text-[13px] text-[#723351]">&times;</span>
                                      <input
                                        id={`denom-${denom}`}
                                        type="number"
                                        inputMode="numeric"
                                        min="0"
                                        step="1"
                                        value={rawQty}
                                        onChange={(e) => updateDenomination(denom, e.target.value)}
                                        placeholder="0"
                                        aria-label={`Quantity of ₹${denom} notes or coins`}
                                        className="w-20 px-2.5 py-1.5 rounded-lg border border-[#CC8BA6] bg-white text-[13.5px] text-center text-[#371024] outline-none focus:border-[#904C6B]"
                                      />
                                      <span className="text-[13px] font-bold text-[#551F3A] text-right flex-1 min-w-[74px]">
                                        = {formatINR(rowTotal)}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>

                              {errors.denominations && (
                                <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                                  {errors.denominations}
                                </p>
                              )}

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E9B1C8]/60">
                                <div className="text-[15px] font-bold text-[#371024]">
                                  Total Physical Cash:{" "}
                                  <span className="text-[#904C6B] text-[18px]">
                                    {formatINR(denominationLive.totalPhysicalCash)}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={handleApplyPhysicalCash}
                                  className="px-4 py-2.5 rounded-xl bg-[#551F3A] hover:bg-[#371024] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                                >
                                  Use as Actual Cash in Hand
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* UPI & Card Refunds and Settlement Details */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-4">
                          <div className="flex items-center gap-3 pb-3 border-b border-[#E9B1C8]/60">
                            <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                              <Smartphone className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="text-[17px] font-bold text-[#371024]">
                                UPI Refunds &amp; Settlement Details
                              </h3>
                              <p className="text-[12.5px] text-[#723351]">
                                UPI Collections entered above:{" "}
                                <strong className="text-[#371024]">
                                  {formatINR(simpleComparison.data.upiCollections)}
                                </strong>
                              </p>
                            </div>
                          </div>

                          <MoneyField
                            id="recordedUpiSales"
                            label="Recorded UPI Sales"
                            value={form.recordedUpiSales}
                            onChange={(v) => updateField("recordedUpiSales", v)}
                            placeholder="e.g., 15000"
                            helpText="Total UPI sales billed in your software or register."
                            error={errors.recordedUpiSales}
                            optional
                          />
                          <MoneyField
                            id="upiRefunds"
                            label="UPI Refunds"
                            value={form.upiRefunds}
                            onChange={(v) => updateField("upiRefunds", v)}
                            placeholder="0"
                            helpText="Refunds issued via UPI during the day."
                            error={errors.upiRefunds}
                            optional
                          />
                          <MoneyField
                            id="upiSettlementAmount"
                            label="UPI Settlement Amount"
                            value={form.upiSettlementAmount}
                            onChange={(v) => updateField("upiSettlementAmount", v)}
                            placeholder="Leave blank if pending"
                            helpText="Bank payout settled so far (shown separately)."
                            error={errors.upiSettlementAmount}
                            optional
                          />
                        </div>

                        <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-4">
                          <div className="flex items-center gap-3 pb-3 border-b border-[#E9B1C8]/60">
                            <span className="w-9 h-9 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                              <CreditCard className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="text-[17px] font-bold text-[#371024]">
                                Card Refunds &amp; Settlement Details
                              </h3>
                              <p className="text-[12.5px] text-[#723351]">
                                Card Collections entered above:{" "}
                                <strong className="text-[#371024]">
                                  {formatINR(simpleComparison.data.cardCollections)}
                                </strong>
                              </p>
                            </div>
                          </div>

                          <MoneyField
                            id="recordedCardSales"
                            label="Recorded Card Sales"
                            value={form.recordedCardSales}
                            onChange={(v) => updateField("recordedCardSales", v)}
                            placeholder="e.g., 5000"
                            helpText="Total card sales recorded in your billing software."
                            error={errors.recordedCardSales}
                            optional
                          />
                          <MoneyField
                            id="cardRefunds"
                            label="Card Refunds"
                            value={form.cardRefunds}
                            onChange={(v) => updateField("cardRefunds", v)}
                            placeholder="0"
                            helpText="Card refunds or voided transactions processed today."
                            error={errors.cardRefunds}
                            optional
                          />
                          <MoneyField
                            id="cardSettlementAmount"
                            label="Card Settlement Amount"
                            value={form.cardSettlementAmount}
                            onChange={(v) => updateField("cardSettlementAmount", v)}
                            placeholder="Leave blank if pending"
                            helpText="Net amount credited to bank (shown separately)."
                            error={errors.cardSettlementAmount}
                            optional
                          />
                        </div>
                      </div>

                      {/* Advanced Form Validation & Actions */}
                      <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 space-y-4">
                        {errors.general && (
                          <p
                            role="alert"
                            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-[13.5px] text-red-800 font-medium"
                          >
                            {errors.general}
                          </p>
                        )}

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.28)] transition-colors cursor-pointer"
                          >
                            <Calculator className="w-4.5 h-4.5" aria-hidden="true" />
                            <span>Calculate Full Reconciliation</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] font-semibold text-[15px] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            <span>Reset</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </section>

          {/* Final Daily Summary Results */}
          {result && (
            <section className="w-full bg-[#F9EEF3]/45 py-12 md:py-16 border-t border-[#E9B1C8] print:bg-white print:border-0 print:py-6">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
                <DailyReconciliationResults result={result} />
              </div>
            </section>
          )}

          {/* How to Use the Tool */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
                  Simple 4-Step Closing
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  How to Use the Daily Cash &amp; UPI Reconciliation Tool
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Close your shop counter cleanly every evening by verifying physical drawer cash,
                  UPI apps, and card terminal totals together.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {RECONCILIATION_STEPS.map((step) => (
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
                  Clear answers on drawer cash reconciliation, denomination counting, and UPI/card
                  settlements.
                </p>
              </div>

              <div className="space-y-3.5">
                {RECONCILIATION_FAQS.map((faq, idx) => {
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

          {/* Billing Software Promotional Section */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-[#371024] text-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-[680px]">
                  <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                    Atriowings Billing Software
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                    Simplify Your Daily Business Accounting
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Manually checking cash, UPI and card collections takes time. Manage daily
                    sales, payment modes, expenses and business transactions more efficiently with
                    our billing software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link href="/solutions/pos" className="hover:text-white underline underline-offset-4">
                      POS &amp; Barcode Billing
                    </Link>
                    <Link
                      href="/solutions/accounting"
                      className="hover:text-white underline underline-offset-4"
                    >
                      GSTR &amp; Shift Closing
                    </Link>
                    <Link
                      href="/tools/free-invoice-generator"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Free Invoice Generator
                    </Link>
                    <Link href="/pricing" className="hover:text-white underline underline-offset-4">
                      Plans &amp; Pricing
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
