"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Info,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { formatINR } from "@/lib/tools/discountProfitEngine";
import {
  buildInvoiceCopyText,
  buildInvoicePreviewSnapshot,
  formatInvoiceDisplayDate,
  generateDraftInvoiceNumber,
  getTodayLocalDateISO,
  INVOICE_GST_RATES,
  InvoiceFormErrors,
  InvoiceFormValues,
  InvoiceGstRate,
  InvoiceLineItemForm,
  validateInvoiceForm,
} from "@/lib/tools/invoiceGeneratorEngine";
import { downloadInvoicePdf } from "@/lib/tools/invoiceGeneratorPdf";
import { INVOICE_GENERATOR_FAQS, INVOICE_GENERATOR_STEPS } from "./invoiceGeneratorContent";

const emptySubscribe = () => () => {};

function createItem(id: string, name = "", quantity = "1", rate = ""): InvoiceLineItemForm {
  return { id, name, quantity, rate };
}

function createInitialForm(todayISO = "", draftInv = "INV-DRAFT-001"): InvoiceFormValues {
  return {
    businessName: "",
    businessAddress: "",
    businessPhone: "",
    businessGstin: "",
    customerName: "",
    customerAddress: "",
    customerPhone: "",
    customerGstin: "",
    invoiceNumber: draftInv,
    invoiceDate: todayISO,
    dueDate: "",
    items: [createItem("item-1", "", "1", "")],
    discount: "",
    gstEnabled: false,
    gstRate: 18,
    supplyType: "intra-state",
    notes: "",
  };
}

export function InvoiceGeneratorClient() {
  const clientTodayISO = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateISO(),
    () => ""
  );
  const clientDraftInv = useSyncExternalStore(
    emptySubscribe,
    () => generateDraftInvoiceNumber(),
    () => "INV-DRAFT-001"
  );

  const [form, setForm] = useState<InvoiceFormValues>(() => createInitialForm("", ""));
  const [errors, setErrors] = useState<InvoiceFormErrors>({});
  const [showBusinessExtras, setShowBusinessExtras] = useState(false);
  const [showCustomerExtras, setShowCustomerExtras] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const effectiveForm = useMemo<InvoiceFormValues>(
    () => ({
      ...form,
      invoiceDate: form.invoiceDate || clientTodayISO,
      invoiceNumber: form.invoiceNumber === "" ? clientDraftInv : form.invoiceNumber,
    }),
    [form, clientTodayISO, clientDraftInv]
  );

  const previewInvoice = useMemo(
    () => buildInvoicePreviewSnapshot(effectiveForm),
    [effectiveForm]
  );

  function updateField<K extends Exclude<keyof InvoiceFormValues, "items">>(
    field: K,
    value: InvoiceFormValues[K]
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof InvoiceFormErrors];
        return next;
      });
    }
  }

  function updateItem(id: string, field: keyof Omit<InvoiceLineItemForm, "id">, value: string) {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
    if (errors.items?.[id]?.[field]) {
      setErrors((prev) => {
        if (!prev.items?.[id]) return prev;
        const nextItems = { ...prev.items };
        const nextRow = { ...nextItems[id] };
        delete nextRow[field];
        if (Object.keys(nextRow).length === 0) {
          delete nextItems[id];
        } else {
          nextItems[id] = nextRow;
        }
        return {
          ...prev,
          items: Object.keys(nextItems).length > 0 ? nextItems : undefined,
        };
      });
    }
  }

  function handleAddItem() {
    const newId = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, createItem(newId, "", "1", "")],
    }));
  }

  function handleRemoveItem(id: string) {
    setForm((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((item) => item.id !== id) };
    });
  }

  function handleLoadSample() {
    setForm({
      businessName: "Atriowings Demo Store",
      businessAddress: "MG Road, Bengaluru",
      businessPhone: "9876543210",
      businessGstin: "",
      customerName: "Ravi",
      customerAddress: "",
      customerPhone: "",
      customerGstin: "",
      invoiceNumber: clientDraftInv || "INV-DEMO-001",
      invoiceDate: clientTodayISO || getTodayLocalDateISO(),
      dueDate: "",
      items: [
        createItem("sample-1", "Notebook", "2", "100"),
        createItem("sample-2", "Pen", "5", "20"),
      ],
      discount: "",
      gstEnabled: false,
      gstRate: 18,
      supplyType: "intra-state",
      notes: "Thank you for your business!",
    });
    setErrors({});
  }

  function handleReset() {
    setForm(createInitialForm(getTodayLocalDateISO(), generateDraftInvoiceNumber()));
    setErrors({});
    setCopied(false);
  }

  function validateOrShowErrors() {
    const validation = validateInvoiceForm(effectiveForm);
    if (!validation.valid || !validation.parsed) {
      setErrors(validation.errors);
      return null;
    }
    setErrors({});
    return validation.parsed;
  }

  function handleDownloadPdf() {
    const validated = validateOrShowErrors();
    if (!validated) return;
    downloadInvoicePdf(validated);
  }

  function handlePrint() {
    const validated = validateOrShowErrors();
    if (!validated) return;
    window.print();
  }

  async function handleCopySummary() {
    const text = buildInvoiceCopyText(previewInvoice);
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
          {/* Hero + Breadcrumb + Form & Live A4 Preview */}
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-18 print:bg-none print:p-0">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 print:max-w-none print:px-0">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="text-[13px] text-[#723351] mb-8 flex flex-wrap items-center gap-2 print:hidden"
              >
                <Link href="/" className="hover:underline font-medium">
                  Home
                </Link>
                <span aria-hidden="true">&rsaquo;</span>
                <span className="text-[#904C6B] font-medium">Atriowings Tools</span>
                <span aria-hidden="true">&rsaquo;</span>
                <span className="font-semibold text-[#371024]">Free Invoice Generator</span>
              </nav>

              {/* Title & Intro */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10 print:hidden">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <FileText className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Free Invoice Generator
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Create a clean, professional invoice in minutes with optional discounts and GST,
                  then download as PDF or print—no login required.
                </p>
              </div>

              {/* Main 2-Column Layout: Form (Left) + Live A4 Preview (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Invoice Form */}
                <div className="lg:col-span-6 space-y-5 print:hidden">
                  {/* Top Bar */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                    <p className="text-[12.5px] text-[#723351]">
                      Everything runs locally in your browser. Nothing is uploaded.
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleLoadSample}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F9EEF3] hover:bg-[#E9B1C8]/45 border border-[#E9B1C8] text-[#723351] text-[12.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                        <span>Example</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:bg-[#F9EEF3] text-[12.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  {/* A. Business & B. Customer Details */}
                  <div className="bg-white border border-[#E9B1C8] rounded-3xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-5">
                    {/* Business */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-[17px] font-bold text-[#371024]">Your Business Details</h2>
                        <button
                          type="button"
                          onClick={() => setShowBusinessExtras((p) => !p)}
                          className="text-[12px] font-semibold text-[#904C6B] hover:underline cursor-pointer"
                        >
                          {showBusinessExtras ? "Hide optional fields" : "+ Address / Phone / GSTIN"}
                        </button>
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="inv-bizName" className="block text-[13.5px] font-semibold text-[#371024]">
                          Business Name <span className="text-[#904C6B]">*</span>
                        </label>
                        <input
                          id="inv-bizName"
                          type="text"
                          value={effectiveForm.businessName}
                          onChange={(e) => updateField("businessName", e.target.value)}
                          placeholder="e.g., Shree Krishna Store"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-[14.5px] outline-none focus:ring-2 ${
                            errors.businessName
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                          }`}
                        />
                        {errors.businessName && (
                          <p role="alert" className="text-[12px] text-red-700 font-medium">
                            {errors.businessName}
                          </p>
                        )}
                      </div>

                      {showBusinessExtras && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              aria-label="Business Address"
                              value={effectiveForm.businessAddress}
                              onChange={(e) => updateField("businessAddress", e.target.value)}
                              placeholder="Business Address (Optional)"
                              className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                            />
                          </div>
                          <input
                            type="text"
                            aria-label="Business Phone Number"
                            value={effectiveForm.businessPhone}
                            onChange={(e) => updateField("businessPhone", e.target.value)}
                            placeholder="Phone Number (Optional)"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                          />
                          <input
                            type="text"
                            aria-label="Business GSTIN"
                            value={effectiveForm.businessGstin}
                            onChange={(e) => updateField("businessGstin", e.target.value)}
                            placeholder="GSTIN (Optional)"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] uppercase outline-none focus:border-[#904C6B]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="border-t border-[#E9B1C8]/60 pt-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-[17px] font-bold text-[#371024]">Customer Details</h2>
                        <button
                          type="button"
                          onClick={() => setShowCustomerExtras((p) => !p)}
                          className="text-[12px] font-semibold text-[#904C6B] hover:underline cursor-pointer"
                        >
                          {showCustomerExtras ? "Hide optional fields" : "+ Address / Phone / GSTIN"}
                        </button>
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="inv-custName" className="block text-[13.5px] font-semibold text-[#371024]">
                          Customer Name <span className="text-[#904C6B]">*</span>
                        </label>
                        <input
                          id="inv-custName"
                          type="text"
                          value={effectiveForm.customerName}
                          onChange={(e) => updateField("customerName", e.target.value)}
                          placeholder="e.g., Ravi Kumar"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-[14.5px] outline-none focus:ring-2 ${
                            errors.customerName
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                          }`}
                        />
                        {errors.customerName && (
                          <p role="alert" className="text-[12px] text-red-700 font-medium">
                            {errors.customerName}
                          </p>
                        )}
                      </div>

                      {showCustomerExtras && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              aria-label="Customer Address"
                              value={effectiveForm.customerAddress}
                              onChange={(e) => updateField("customerAddress", e.target.value)}
                              placeholder="Customer Address (Optional)"
                              className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                            />
                          </div>
                          <input
                            type="text"
                            aria-label="Customer Phone"
                            value={effectiveForm.customerPhone}
                            onChange={(e) => updateField("customerPhone", e.target.value)}
                            placeholder="Customer Phone (Optional)"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                          />
                          <input
                            type="text"
                            aria-label="Customer GSTIN"
                            value={effectiveForm.customerGstin}
                            onChange={(e) => updateField("customerGstin", e.target.value)}
                            placeholder="Customer GSTIN (Optional)"
                            className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] uppercase outline-none focus:border-[#904C6B]"
                          />
                        </div>
                      )}
                    </div>

                    {/* C. Invoice Details */}
                    <div className="border-t border-[#E9B1C8]/60 pt-4 space-y-3">
                      <h2 className="text-[17px] font-bold text-[#371024]">Invoice Details</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label htmlFor="inv-num" className="block text-[13px] font-semibold text-[#371024]">
                            Invoice Number <span className="text-[#904C6B]">*</span>
                          </label>
                          <input
                            id="inv-num"
                            type="text"
                            value={effectiveForm.invoiceNumber}
                            onChange={(e) => updateField("invoiceNumber", e.target.value)}
                            className={`w-full px-3 py-2 rounded-xl border text-[13.5px] font-mono outline-none ${
                              errors.invoiceNumber ? "border-red-500" : "border-[#CC8BA6] focus:border-[#904C6B]"
                            }`}
                          />
                          {errors.invoiceNumber && (
                            <p role="alert" className="text-[11.5px] text-red-700">{errors.invoiceNumber}</p>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="inv-date" className="block text-[13px] font-semibold text-[#371024]">
                            Invoice Date <span className="text-[#904C6B]">*</span>
                          </label>
                          <input
                            id="inv-date"
                            type="date"
                            value={effectiveForm.invoiceDate}
                            onChange={(e) => updateField("invoiceDate", e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                          />
                          {errors.invoiceDate && (
                            <p role="alert" className="text-[11.5px] text-red-700">{errors.invoiceDate}</p>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="inv-due" className="block text-[13px] font-semibold text-[#371024]">
                            Due Date <span className="font-normal text-[#723351]">(Opt.)</span>
                          </label>
                          <input
                            id="inv-due"
                            type="date"
                            value={effectiveForm.dueDate}
                            onChange={(e) => updateField("dueDate", e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                          />
                        </div>
                      </div>
                      <p className="text-[11.5px] text-[#723351]">
                        Draft invoice number is editable—update it to match your own sequential register.
                      </p>
                    </div>
                  </div>

                  {/* D. Line Items */}
                  <div className="bg-white border border-[#E9B1C8] rounded-3xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-[17px] font-bold text-[#371024]">Items / Services</h2>
                      <button
                        type="button"
                        onClick={handleAddItem}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F9EEF3] hover:bg-[#E9B1C8]/45 border border-[#E9B1C8] text-[#723351] text-[12.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add Item</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {effectiveForm.items.map((item, idx) => {
                        const rowErr = errors.items?.[item.id];
                        const computed = previewInvoice.items[idx];
                        return (
                          <div
                            key={item.id}
                            className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-3.5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12px] font-bold text-[#723351]">
                                Item #{idx + 1}
                              </span>
                              <div className="flex items-center gap-3">
                                <span className="text-[13px] font-bold text-[#371024]">
                                  {formatINR(computed?.lineTotal ?? 0)}
                                </span>
                                {effectiveForm.items.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveItem(item.id)}
                                    aria-label={`Remove item ${idx + 1}`}
                                    className="text-red-700 hover:text-red-900 p-1 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                              <div className="sm:col-span-6 space-y-1">
                                <input
                                  type="text"
                                  aria-label={`Item ${idx + 1} name`}
                                  value={item.name}
                                  onChange={(e) => updateItem(item.id, "name", e.target.value)}
                                  placeholder="Item / Service Name *"
                                  className={`w-full px-3 py-2 rounded-xl border bg-white text-[13.5px] outline-none ${
                                    rowErr?.name ? "border-red-500" : "border-[#CC8BA6] focus:border-[#904C6B]"
                                  }`}
                                />
                                {rowErr?.name && (
                                  <p role="alert" className="text-[11.5px] text-red-700">{rowErr.name}</p>
                                )}
                              </div>
                              <div className="sm:col-span-3 space-y-1">
                                <input
                                  type="number"
                                  aria-label={`Item ${idx + 1} quantity`}
                                  min="0"
                                  step="any"
                                  value={item.quantity}
                                  onChange={(e) => updateItem(item.id, "quantity", e.target.value)}
                                  placeholder="Qty *"
                                  className={`w-full px-3 py-2 rounded-xl border bg-white text-[13.5px] outline-none ${
                                    rowErr?.quantity ? "border-red-500" : "border-[#CC8BA6] focus:border-[#904C6B]"
                                  }`}
                                />
                                {rowErr?.quantity && (
                                  <p role="alert" className="text-[11.5px] text-red-700">{rowErr.quantity}</p>
                                )}
                              </div>
                              <div className="sm:col-span-3 space-y-1">
                                <input
                                  type="number"
                                  aria-label={`Item ${idx + 1} rate`}
                                  min="0"
                                  step="any"
                                  value={item.rate}
                                  onChange={(e) => updateItem(item.id, "rate", e.target.value)}
                                  placeholder="Rate (₹) *"
                                  className={`w-full px-3 py-2 rounded-xl border bg-white text-[13.5px] outline-none ${
                                    rowErr?.rate ? "border-red-500" : "border-[#CC8BA6] focus:border-[#904C6B]"
                                  }`}
                                />
                                {rowErr?.rate && (
                                  <p role="alert" className="text-[11.5px] text-red-700">{rowErr.rate}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* E. Discount, F. Optional GST & G. Notes */}
                  <div className="bg-white border border-[#E9B1C8] rounded-3xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div className="space-y-1">
                        <label htmlFor="inv-discount" className="block text-[13.5px] font-semibold text-[#371024]">
                          Discount (₹) <span className="font-normal text-[#723351]">(Optional)</span>
                        </label>
                        <input
                          id="inv-discount"
                          type="number"
                          min="0"
                          step="any"
                          value={effectiveForm.discount}
                          onChange={(e) => updateField("discount", e.target.value)}
                          placeholder="0"
                          className={`w-full px-3.5 py-2 rounded-xl border text-[14px] outline-none ${
                            errors.discount ? "border-red-500" : "border-[#CC8BA6] focus:border-[#904C6B]"
                          }`}
                        />
                        {errors.discount && (
                          <p role="alert" className="text-[11.5px] text-red-700">{errors.discount}</p>
                        )}
                      </div>

                      <div className="space-y-2 pt-1">
                        <label className="flex items-center justify-between gap-3 rounded-xl border border-[#E9B1C8] bg-[#FDF8FA] px-4 py-2.5 cursor-pointer">
                          <span className="text-[14px] font-semibold text-[#371024]">Add GST</span>
                          <input
                            type="checkbox"
                            checked={effectiveForm.gstEnabled}
                            onChange={(e) => updateField("gstEnabled", e.target.checked)}
                            className="w-4.5 h-4.5 accent-[#904C6B]"
                          />
                        </label>
                      </div>
                    </div>

                    {effectiveForm.gstEnabled && (
                      <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 space-y-3">
                        <div className="space-y-1.5">
                          <span className="block text-[13px] font-semibold text-[#371024]">
                            GST Rate
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {INVOICE_GST_RATES.map((rate: InvoiceGstRate) => (
                              <button
                                key={rate}
                                type="button"
                                onClick={() => updateField("gstRate", rate)}
                                className={`px-3 py-1.5 rounded-xl text-[13px] font-semibold border cursor-pointer ${
                                  effectiveForm.gstRate === rate
                                    ? "bg-[#904C6B] border-[#904C6B] text-white"
                                    : "bg-white border-[#CC8BA6] text-[#551F3A]"
                                }`}
                              >
                                {rate}%
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-[13px] font-semibold text-[#371024]">
                            Supply Type
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => updateField("supplyType", "intra-state")}
                              className={`px-3 py-2 rounded-xl text-[13px] font-semibold border cursor-pointer ${
                                effectiveForm.supplyType === "intra-state"
                                  ? "bg-[#904C6B] border-[#904C6B] text-white"
                                  : "bg-white border-[#CC8BA6] text-[#551F3A]"
                              }`}
                            >
                              Intra-state (CGST + SGST)
                            </button>
                            <button
                              type="button"
                              onClick={() => updateField("supplyType", "inter-state")}
                              className={`px-3 py-2 rounded-xl text-[13px] font-semibold border cursor-pointer ${
                                effectiveForm.supplyType === "inter-state"
                                  ? "bg-[#904C6B] border-[#904C6B] text-white"
                                  : "bg-white border-[#CC8BA6] text-[#551F3A]"
                              }`}
                            >
                              Inter-state (IGST)
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <label htmlFor="inv-notes" className="block text-[13.5px] font-semibold text-[#371024]">
                        Notes <span className="font-normal text-[#723351]">(Optional)</span>
                      </label>
                      <textarea
                        id="inv-notes"
                        rows={2}
                        value={effectiveForm.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="Payment terms, UPI ID, or thank-you note..."
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] outline-none focus:border-[#904C6B]"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Live A4 Invoice Preview + Actions */}
                <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-24 print:static">
                  {/* Action Bar */}
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl p-4 flex flex-wrap items-center gap-2.5 shadow-xs print:hidden">
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14px] shadow-[0_6px_16px_rgba(114,51,81,0.25)] transition-colors cursor-pointer flex-1 sm:flex-initial"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download Invoice PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#CC8BA6] text-[#371024] hover:bg-[#F9EEF3] font-semibold text-[14px] transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                      <span>Print Invoice</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:bg-[#F9EEF3] font-semibold text-[13.5px] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* A4 Invoice Document Preview (Printable) */}
                  <div className="bg-white border border-[#E9B1C8] rounded-3xl overflow-hidden shadow-[0_12px_32px_-8px_rgba(55,16,36,0.12)] print:border-0 print:rounded-none print:shadow-none">
                    {/* Invoice Header */}
                    <div className="bg-[#371024] text-white print:bg-white print:text-[#371024] print:border-b-2 print:border-[#371024] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-[20px] font-extrabold leading-tight">
                          {previewInvoice.businessName}
                        </div>
                        {previewInvoice.businessAddress && (
                          <div className="text-[12.5px] text-[#E9B1C8] print:text-[#551F3A]">
                            {previewInvoice.businessAddress}
                          </div>
                        )}
                        {previewInvoice.businessPhone && (
                          <div className="text-[12.5px] text-[#E9B1C8] print:text-[#551F3A]">
                            Ph: {previewInvoice.businessPhone}
                          </div>
                        )}
                        {previewInvoice.businessGstin && (
                          <div className="text-[12.5px] text-[#E9B1C8] print:text-[#551F3A]">
                            GSTIN: {previewInvoice.businessGstin}
                          </div>
                        )}
                      </div>

                      <div className="sm:text-right space-y-1">
                        <div className="text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8] print:text-[#723351]">
                          {previewInvoice.gstEnabled ? "Tax Invoice" : "Invoice"}
                        </div>
                        <div className="text-[15px] font-bold font-mono">
                          #{previewInvoice.invoiceNumber}
                        </div>
                        <div className="text-[12.5px] text-[#E9B1C8] print:text-[#551F3A]">
                          Date: {formatInvoiceDisplayDate(previewInvoice.invoiceDate)}
                        </div>
                        {previewInvoice.dueDate && (
                          <div className="text-[12.5px] text-[#E9B1C8] print:text-[#551F3A]">
                            Due: {formatInvoiceDisplayDate(previewInvoice.dueDate)}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bill To */}
                    <div className="p-6 sm:p-7 space-y-6">
                      <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                          Bill To
                        </div>
                        <div className="text-[16px] font-bold text-[#371024]">
                          {previewInvoice.customerName}
                        </div>
                        {previewInvoice.customerAddress && (
                          <div className="text-[13px] text-[#551F3A]">
                            {previewInvoice.customerAddress}
                          </div>
                        )}
                        {previewInvoice.customerPhone && (
                          <div className="text-[13px] text-[#551F3A]">
                            Ph: {previewInvoice.customerPhone}
                          </div>
                        )}
                        {previewInvoice.customerGstin && (
                          <div className="text-[13px] text-[#551F3A]">
                            GSTIN: {previewInvoice.customerGstin}
                          </div>
                        )}
                      </div>

                      {/* Items Table */}
                      <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
                        <table className="w-full text-left border-collapse text-[13.5px]">
                          <thead>
                            <tr className="bg-[#F9EEF3] text-[#371024] font-bold">
                              <th className="p-3">#</th>
                              <th className="p-3">Item / Service</th>
                              <th className="p-3 text-right">Qty</th>
                              <th className="p-3 text-right">Rate</th>
                              <th className="p-3 text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E9B1C8]/60">
                            {previewInvoice.items.map((item, idx) => (
                              <tr key={item.id}>
                                <td className="p-3 text-[#723351]">{idx + 1}</td>
                                <td className="p-3 font-medium text-[#371024]">{item.name}</td>
                                <td className="p-3 text-right tabular-nums text-[#551F3A]">
                                  {item.quantity}
                                </td>
                                <td className="p-3 text-right tabular-nums text-[#551F3A]">
                                  {formatINR(item.rate)}
                                </td>
                                <td className="p-3 text-right tabular-nums font-semibold text-[#371024]">
                                  {formatINR(item.lineTotal)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Totals */}
                      <div className="flex justify-end">
                        <div className="w-full sm:w-[290px] space-y-2 text-[14px]">
                          <div className="flex justify-between text-[#551F3A]">
                            <span>Subtotal</span>
                            <span className="font-semibold tabular-nums">
                              {formatINR(previewInvoice.subtotal)}
                            </span>
                          </div>
                          {previewInvoice.discount > 0 && (
                            <>
                              <div className="flex justify-between text-emerald-700">
                                <span>Discount</span>
                                <span className="font-semibold tabular-nums">
                                  &minus;{formatINR(previewInvoice.discount)}
                                </span>
                              </div>
                              <div className="flex justify-between text-[#551F3A]">
                                <span>Taxable Amount</span>
                                <span className="font-semibold tabular-nums">
                                  {formatINR(previewInvoice.taxableAmount)}
                                </span>
                              </div>
                            </>
                          )}
                          {previewInvoice.gstEnabled && (
                            <>
                              {previewInvoice.supplyType === "intra-state" ? (
                                <>
                                  <div className="flex justify-between text-[#551F3A]">
                                    <span>CGST ({previewInvoice.cgstRate}%)</span>
                                    <span className="font-semibold tabular-nums">
                                      {formatINR(previewInvoice.cgstAmount)}
                                    </span>
                                  </div>
                                  <div className="flex justify-between text-[#551F3A]">
                                    <span>SGST ({previewInvoice.sgstRate}%)</span>
                                    <span className="font-semibold tabular-nums">
                                      {formatINR(previewInvoice.sgstAmount)}
                                    </span>
                                  </div>
                                </>
                              ) : (
                                <div className="flex justify-between text-[#551F3A]">
                                  <span>IGST ({previewInvoice.igstRate}%)</span>
                                  <span className="font-semibold tabular-nums">
                                    {formatINR(previewInvoice.igstAmount)}
                                  </span>
                                </div>
                              )}
                            </>
                          )}
                          <div className="pt-2 border-t border-[#E9B1C8] flex justify-between items-center text-[16px] font-extrabold text-[#371024]">
                            <span>Grand Total</span>
                            <span className="text-[#904C6B] text-[20px] tabular-nums">
                              {formatINR(previewInvoice.grandTotal)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {previewInvoice.notes && (
                        <div className="pt-3 border-t border-[#E9B1C8]/60 text-[12.5px] text-[#551F3A]">
                          <div className="font-bold text-[#371024] mb-0.5">Notes</div>
                          <p>{previewInvoice.notes}</p>
                        </div>
                      )}

                      <div className="pt-3 border-t border-[#E9B1C8]/60 flex items-start gap-2 text-[11.5px] text-[#723351]">
                        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 print:hidden" aria-hidden="true" />
                        <span>
                          Please verify invoice details and applicable GST requirements before
                          issuing. This utility does not generate e-invoices or e-way bills.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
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
                  How to Use the Free Invoice Generator
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {INVOICE_GENERATOR_STEPS.map((step) => (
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
                {INVOICE_GENERATOR_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <div
                      key={faq.q}
                      className={`bg-white border rounded-2xl overflow-hidden transition-colors ${
                        isOpen ? "border-[#904C6B]" : "border-[#E9B1C8] hover:border-[#904C6B]"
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
                            className={`text-[12px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                              isOpen
                                ? "bg-[#904C6B] text-white"
                                : "bg-[#E9B1C8]/35 text-[#723351]"
                            }`}
                          >
                            {num}
                          </span>
                          <h3 className="text-[15.5px] font-semibold text-[#371024]">{faq.q}</h3>
                        </div>
                        <ChevronDown
                          className={`w-4.5 h-4.5 text-[#904C6B] shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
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
                    A2Z Billing by Atriowings
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                    Need Full GST Billing, Inventory &amp; Customer Ledgers?
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Upgrade from manual invoices to automated GST billing, barcode scanning,
                    payment tracking, and stock management with A2Z Billing Software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link
                      href="/tools/mrp-discount-calculator"
                      className="hover:text-white underline underline-offset-4"
                    >
                      MRP &amp; Discount Calculator
                    </Link>
                    <Link
                      href="/tools/daily-cash-upi-reconciliation"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Daily Cash &amp; UPI Reconciliation
                    </Link>
                    <Link
                      href="/solutions/invoicing"
                      className="hover:text-white underline underline-offset-4"
                    >
                      GST &amp; Non-GST Invoicing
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
